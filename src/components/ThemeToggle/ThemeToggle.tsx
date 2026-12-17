import { FaMoon, FaSun } from 'react-icons/fa'
import { usePreferences } from '../../preferences/PreferencesContext'

export default function ThemeToggle() {
    const { theme, toggleTheme } = usePreferences()
    const isDark = theme === 'dark'
    const label = isDark ? 'מעבר למצב בהיר' : 'מעבר למצב כהה'

    return (
        <button type="button" className="nav-tool-btn theme-toggle" onClick={toggleTheme} aria-label={label} title={label}>
            {isDark ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
        </button>
    )
}
