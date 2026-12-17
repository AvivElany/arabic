/**
 * PostCSS plugin that derives a dark theme from the site's (light) CSS at build time.
 *
 * For every rule that declares a color, it emits a twin rule scoped to
 * `html[data-theme="dark"]` right after the original, with the colors remapped:
 *   - light backgrounds  -> dark surfaces (hue kept, saturation softened)
 *   - dark text          -> light text
 *   - light borders      -> dark borders
 * Colors that already work on a dark page (dark navbar/hero/footer, white text on
 * accents, mid-tone accents) are kept as is. Every color declaration gets a twin,
 * even an unchanged one, so the cascade order between rules is the same in both themes.
 *
 * To hand-tune a spot, write a normal `html[data-theme="dark"] .x { ... }` rule:
 * rules whose selectors already mention data-theme are left alone.
 * A file containing the comment `dark-theme: ignore` is skipped entirely.
 */
import type { Declaration, Plugin, Rule } from 'postcss'

type RGBA = { r: number; g: number; b: number; a: number }
type Role = 'bg' | 'text' | 'border' | 'keep'

const DARK_ATTR = 'html[data-theme="dark"]'

const NAMED: Record<string, RGBA> = {
    white: { r: 255, g: 255, b: 255, a: 1 },
    black: { r: 0, g: 0, b: 0, a: 1 },
    gray: { r: 128, g: 128, b: 128, a: 1 },
    grey: { r: 128, g: 128, b: 128, a: 1 },
}

const COLOR_RE = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\b(?:white|black|gray|grey)\b/g

function parseColor(token: string): RGBA | null {
    const t = token.toLowerCase()
    if (NAMED[t]) return { ...NAMED[t] }
    if (t.startsWith('#')) {
        let h = t.slice(1)
        if (h.length === 3 || h.length === 4) h = [...h].map(c => c + c).join('')
        if (h.length !== 6 && h.length !== 8) return null
        return {
            r: parseInt(h.slice(0, 2), 16),
            g: parseInt(h.slice(2, 4), 16),
            b: parseInt(h.slice(4, 6), 16),
            a: h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1,
        }
    }
    const m = t.match(/rgba?\(([^)]*)\)/)
    if (!m) return null
    const parts = m[1].split(/[\s,/]+/).filter(Boolean)
    if (parts.length < 3) return null
    const num = (p: string, max: number) => (p.endsWith('%') ? (parseFloat(p) / 100) * max : parseFloat(p))
    return {
        r: num(parts[0], 255),
        g: num(parts[1], 255),
        b: num(parts[2], 255),
        a: parts[3] !== undefined ? num(parts[3], 1) : 1,
    }
}

function toHsl({ r, g, b }: RGBA) {
    r /= 255; g /= 255; b /= 255
    const max = Math.max(r, g, b), min = Math.min(r, g, b)
    const l = (max + min) / 2
    let h = 0, s = 0
    if (max !== min) {
        const d = max - min
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
        if (max === r) h = (g - b) / d + (g < b ? 6 : 0)
        else if (max === g) h = (b - r) / d + 2
        else h = (r - g) / d + 4
        h /= 6
    }
    return { h, s, l }
}

function fromHsl(h: number, s: number, l: number, a: number): string {
    const hue2rgb = (p: number, q: number, t: number) => {
        if (t < 0) t += 1
        if (t > 1) t -= 1
        if (t < 1 / 6) return p + (q - p) * 6 * t
        if (t < 1 / 2) return q
        if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6
        return p
    }
    let r = l, g = l, b = l
    if (s !== 0) {
        const q = l < 0.5 ? l * (1 + s) : l + s - l * s
        const p = 2 * l - q
        r = hue2rgb(p, q, h + 1 / 3)
        g = hue2rgb(p, q, h)
        b = hue2rgb(p, q, h - 1 / 3)
    }
    const c = (x: number) => Math.round(x * 255)
    return a >= 1 ? `rgb(${c(r)}, ${c(g)}, ${c(b)})` : `rgba(${c(r)}, ${c(g)}, ${c(b)}, ${+a.toFixed(3)})`
}

function remap(token: string, role: Role): string {
    if (role === 'keep') return token
    const rgba = parseColor(token)
    if (!rgba) return token
    const { h, s, l } = toHsl(rgba)
    switch (role) {
        case 'bg':
            // light surface -> dark surface: white ≈ #1a1c1e, pale tints stay tinted
            if (l < 0.55) return token
            return fromHsl(h, s * 0.45, 0.1 + (1 - l) * 0.3, rgba.a)
        case 'text':
            // dark ink -> light ink, hue kept so brand greens/blues stay recognisable
            if (l > 0.55) return token
            return fromHsl(h, Math.min(s, 0.75), 0.93 - l * 0.33, rgba.a)
        case 'border':
            if (l < 0.7) return token
            return fromHsl(h, s * 0.4, 0.2 + (1 - l) * 0.4, rgba.a)
    }
}

function roleForProp(prop: string, gradientText = false): Role | null {
    if (prop === 'background' || prop === 'background-color' || prop === 'background-image') {
        return gradientText ? 'text' : 'bg'
    }
    if (prop === 'color' || prop === 'fill' || prop === 'stroke' || prop === 'caret-color' || prop === '-webkit-text-fill-color') {
        return 'text'
    }
    if (prop.startsWith('border') && !prop.includes('radius') && !prop.includes('width') && !prop.includes('style')) {
        return 'border'
    }
    if (prop === 'outline-color' || prop === 'column-rule-color') return 'border'
    return null
}

/** A rule keeps a bright, saturated background (an accent button) in dark mode: its text must not flip */
function keepsBrightBackground(rule: Rule): boolean {
    return rule.nodes.some(n => {
        if (n.type !== 'decl' || roleForProp(n.prop.toLowerCase()) !== 'bg') return false
        return (n.value.match(COLOR_RE) ?? []).some(tok => {
            const c = parseColor(tok)
            if (!c || c.a < 0.6) return false
            const { s, l } = toHsl(c)
            return remap(tok, 'bg') === tok && l > 0.4 && s > 0.3
        })
    })
}

function roleFor(decl: Declaration, gradientText: boolean, varRoles: Map<string, Set<Role>>): Role | null {
    const prop = decl.prop.toLowerCase()
    if (prop.startsWith('--')) {
        if (/shadow|radius|transition|duration/.test(prop)) return null
        // Prefer how the variable is actually used in this file
        const used = varRoles.get(prop)
        if (used?.has('text')) return 'text'
        if (used?.has('bg')) return 'bg'
        if (used?.has('border')) return 'border'
        if (/text|label|ink|fg/.test(prop)) return 'text'
        if (/border/.test(prop)) return 'border'
        return 'bg' // surfaces, inputs, hovers: only light values change anyway
    }
    return roleForProp(prop, gradientText)
}

function darkSelector(sel: string): string {
    const s = sel.trim()
    if (/^html\b/.test(s)) return s.replace(/^html/, DARK_ATTR)
    if (/^:root\b/.test(s)) return s.replace(/^:root/, DARK_ATTR)
    if (/^body\b/.test(s)) return `${DARK_ATTR} ${s}`
    return `${DARK_ATTR} ${s}`
}

function insideKeyframes(rule: Rule): boolean {
    let p = rule.parent
    while (p) {
        if (p.type === 'atrule' && /keyframes$/i.test((p as { name: string }).name)) return true
        p = p.parent as typeof p
    }
    return false
}

export default function darkTheme(): Plugin {
    return {
        postcssPlugin: 'derive-dark-theme',
        Once(root) {
            const file = root.source?.input.file ?? ''
            if (/node_modules/.test(file)) return
            if (root.toString().includes('dark-theme: ignore')) return

            // Which roles each custom property plays (`color: var(--x)` makes --x a text color)
            const varRoles = new Map<string, Set<Role>>()
            root.walkDecls(decl => {
                const role = roleForProp(decl.prop.toLowerCase())
                if (!role) return
                for (const m of decl.value.matchAll(/var\(\s*(--[\w-]+)/g)) {
                    if (!varRoles.has(m[1])) varRoles.set(m[1], new Set())
                    varRoles.get(m[1])!.add(role)
                }
            })

            root.walkRules(rule => {
                if (insideKeyframes(rule)) return
                if (rule.selector.includes('data-theme')) return

                const gradientText = rule.nodes.some(
                    n => n.type === 'decl' && /background-clip|text-fill-color/.test(n.prop) && /text|transparent/.test(n.value),
                )

                const brightBg = keepsBrightBackground(rule)

                const twinDecls: Declaration[] = []
                rule.walkDecls(decl => {
                    if (decl.parent !== rule) return
                    let role = roleFor(decl, gradientText, varRoles)
                    if (!role) return
                    if (role === 'text' && brightBg) role = 'keep'
                    if (!decl.value.match(COLOR_RE)) return
                    const value = decl.value.replace(COLOR_RE, tok => remap(tok, role))
                    twinDecls.push(decl.clone({ value }))
                })
                if (!twinDecls.length) return

                const twin = rule.clone({ selectors: rule.selectors.map(darkSelector) })
                twin.removeAll()
                twin.append(...twinDecls)
                rule.after(twin)
            })
        },
    }
}
darkTheme.postcss = true
