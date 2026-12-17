import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { FaUniversalAccess, FaTimes } from 'react-icons/fa'
import { usePreferences } from '../../preferences/PreferencesContext'
import { FONT_SCALES } from '../../preferences/preferences'
import './AccessibilityMenu.css'

export default function AccessibilityMenu() {
    const { prefs, theme, toggleTheme, update, reset } = usePreferences()
    const [open, setOpen] = useState(false)
    const panelRef = useRef<HTMLDivElement>(null)
    const triggerRef = useRef<HTMLButtonElement>(null)
    const titleId = useId()

    const close = useCallback((returnFocus = true) => {
        setOpen(false)
        if (returnFocus) triggerRef.current?.focus()
    }, [])

    // Move focus into the panel when it opens; Escape / click outside closes it
    useEffect(() => {
        if (!open) return
        panelRef.current?.querySelector<HTMLElement>('button, a')?.focus()

        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') close()
        }
        const onPointer = (e: PointerEvent) => {
            const target = e.target as Node
            if (!panelRef.current?.contains(target) && !triggerRef.current?.contains(target)) close(false)
        }
        document.addEventListener('keydown', onKey)
        document.addEventListener('pointerdown', onPointer)
        return () => {
            document.removeEventListener('keydown', onKey)
            document.removeEventListener('pointerdown', onPointer)
        }
    }, [open, close])

    const scalePercent = Math.round((FONT_SCALES[prefs.fontScale] ?? 1) * 100)

    const toggles: { label: string; pressed: boolean; onClick: () => void }[] = [
        { label: 'מצב כהה', pressed: theme === 'dark', onClick: toggleTheme },
        { label: 'הדגשת קישורים', pressed: prefs.highlightLinks, onClick: () => update({ highlightLinks: !prefs.highlightLinks }) },
        { label: 'עצירת אנימציות', pressed: prefs.reduceMotion, onClick: () => update({ reduceMotion: !prefs.reduceMotion }) },
        { label: 'גופן קריא', pressed: prefs.readableFont, onClick: () => update({ readableFont: !prefs.readableFont }) },
    ]

    return (
        <>
            <button
                ref={triggerRef}
                type="button"
                className="nav-tool-btn"
                aria-label="תפריט נגישות"
                title="תפריט נגישות"
                aria-expanded={open}
                aria-controls="a11y-panel"
                onClick={() => (open ? close() : setOpen(true))}
            >
                <FaUniversalAccess aria-hidden="true" />
            </button>

            {open && createPortal(
                <div
                    ref={panelRef}
                    id="a11y-panel"
                    className="a11y-panel"
                    role="dialog"
                    aria-labelledby={titleId}
                >
                    <div className="a11y-panel__header">
                        <h2 id={titleId} className="a11y-panel__title">תפריט נגישות</h2>
                        <button type="button" className="a11y-panel__close" aria-label="סגירת תפריט הנגישות" onClick={() => close()}>
                            <FaTimes aria-hidden="true" />
                        </button>
                    </div>

                    <div className="a11y-panel__group" role="group" aria-labelledby={`${titleId}-size`}>
                        <span id={`${titleId}-size`} className="a11y-panel__label">גודל טקסט</span>
                        <div className="a11y-panel__size">
                            <button
                                type="button"
                                aria-label="הקטנת טקסט"
                                disabled={prefs.fontScale <= 0}
                                onClick={() => update({ fontScale: prefs.fontScale - 1 })}
                            >
                                א-
                            </button>
                            <span aria-live="polite">{scalePercent}%</span>
                            <button
                                type="button"
                                aria-label="הגדלת טקסט"
                                disabled={prefs.fontScale >= FONT_SCALES.length - 1}
                                onClick={() => update({ fontScale: prefs.fontScale + 1 })}
                            >
                                א+
                            </button>
                        </div>
                    </div>

                    <ul className="a11y-panel__toggles">
                        {toggles.map(t => (
                            <li key={t.label}>
                                <button type="button" aria-pressed={t.pressed} onClick={t.onClick}>
                                    <span className="a11y-switch" aria-hidden="true" />
                                    {t.label}
                                </button>
                            </li>
                        ))}
                    </ul>

                    <div className="a11y-panel__footer">
                        <button type="button" className="a11y-panel__reset" onClick={reset}>
                            איפוס הגדרות
                        </button>
                        <Link to="/accessibility" onClick={() => close(false)}>הצהרת נגישות</Link>
                    </div>
                </div>,
                document.body,
            )}
        </>
    )
}
