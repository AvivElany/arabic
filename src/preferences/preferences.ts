// Theme + accessibility preferences, saved only on the visitor's device (localStorage).
// The inline script in index.html reads the same key before first paint: keep them in sync.

export type Theme = 'light' | 'dark'

export interface Preferences {
    theme?: Theme            // undefined = follow the operating system
    fontScale: number        // index into FONT_SCALES
    highlightLinks: boolean
    reduceMotion: boolean
    readableFont: boolean
}

export const STORAGE_KEY = 'sitePreferences'
export const FONT_SCALES = [1, 1.125, 1.25, 1.5]

export const DEFAULT_PREFERENCES: Preferences = {
    fontScale: 0,
    highlightLinks: false,
    reduceMotion: false,
    readableFont: false,
}

export function loadPreferences(): Preferences {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
        return { ...DEFAULT_PREFERENCES, ...saved }
    } catch {
        return { ...DEFAULT_PREFERENCES }
    }
}

export function savePreferences(prefs: Preferences) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs))
    } catch {
        // storage unavailable (private mode / blocked): preferences just won't persist
    }
}

export function systemTheme(): Theme {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function systemPrefersReducedMotion(): boolean {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
