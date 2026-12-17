import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { MotionConfig } from 'motion/react'
import { PreferencesContext } from './PreferencesContext'
import {
    DEFAULT_PREFERENCES,
    FONT_SCALES,
    loadPreferences,
    savePreferences,
    systemPrefersReducedMotion,
    systemTheme,
    type Preferences,
    type Theme,
} from './preferences'

const THEME_TRANSITION_MS = 400

export default function PreferencesProvider({ children }: { children: ReactNode }) {
    const [prefs, setPrefs] = useState<Preferences>(loadPreferences)
    const [osTheme, setOsTheme] = useState<Theme>(systemTheme)
    const [osReducedMotion, setOsReducedMotion] = useState(systemPrefersReducedMotion)

    // Follow live changes of the operating-system settings
    useEffect(() => {
        const themeQuery = window.matchMedia('(prefers-color-scheme: dark)')
        const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
        const onTheme = () => setOsTheme(themeQuery.matches ? 'dark' : 'light')
        const onMotion = () => setOsReducedMotion(motionQuery.matches)
        themeQuery.addEventListener('change', onTheme)
        motionQuery.addEventListener('change', onMotion)
        return () => {
            themeQuery.removeEventListener('change', onTheme)
            motionQuery.removeEventListener('change', onMotion)
        }
    }, [])

    const theme = prefs.theme ?? osTheme
    const reduceMotion = prefs.reduceMotion || osReducedMotion

    // Reflect preferences on <html> so plain CSS (and Bootstrap) can use them
    useEffect(() => {
        const html = document.documentElement
        html.setAttribute('data-theme', theme)
        html.setAttribute('data-bs-theme', theme)
        html.style.fontSize = `${(FONT_SCALES[prefs.fontScale] ?? 1) * 100}%`
        html.classList.toggle('a11y-highlight-links', prefs.highlightLinks)
        html.classList.toggle('a11y-reduce-motion', reduceMotion)
        html.classList.toggle('a11y-readable-font', prefs.readableFont)
    }, [theme, prefs, reduceMotion])

    const update = useCallback((patch: Partial<Preferences>) => {
        setPrefs(prev => {
            const next = { ...prev, ...patch }
            savePreferences(next)
            return next
        })
    }, [])

    const toggleTheme = useCallback(() => {
        const html = document.documentElement
        // Animate colors only while switching, so it never interferes with other transitions
        if (!html.classList.contains('a11y-reduce-motion')) {
            html.classList.add('theme-switching')
            window.setTimeout(() => html.classList.remove('theme-switching'), THEME_TRANSITION_MS)
        }
        update({ theme: theme === 'dark' ? 'light' : 'dark' })
    }, [theme, update])

    const reset = useCallback(() => {
        setPrefs({ ...DEFAULT_PREFERENCES })
        savePreferences({ ...DEFAULT_PREFERENCES })
    }, [])

    const value = useMemo(
        () => ({ prefs, theme, reduceMotion, toggleTheme, update, reset }),
        [prefs, theme, reduceMotion, toggleTheme, update, reset],
    )

    return (
        <PreferencesContext.Provider value={value}>
            {/* "always" turns off movement/scale animations from the motion library */}
            <MotionConfig reducedMotion={reduceMotion ? 'always' : 'never'}>
                {children}
            </MotionConfig>
        </PreferencesContext.Provider>
    )
}
