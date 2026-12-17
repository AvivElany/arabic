import { createContext, useContext } from 'react'
import type { Preferences, Theme } from './preferences'

export interface PreferencesContextValue {
    prefs: Preferences
    theme: Theme                       // the theme actually shown (saved choice or system)
    reduceMotion: boolean              // user toggle OR operating-system setting
    toggleTheme: () => void
    update: (patch: Partial<Preferences>) => void
    reset: () => void
}

export const PreferencesContext = createContext<PreferencesContextValue | null>(null)

export function usePreferences(): PreferencesContextValue {
    const ctx = useContext(PreferencesContext)
    if (!ctx) throw new Error('usePreferences must be used inside <PreferencesProvider>')
    return ctx
}
