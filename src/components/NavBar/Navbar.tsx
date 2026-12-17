import { Link, NavLink, useLocation } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import type { IconType } from 'react-icons'
import { FaBars, FaBook, FaHome, FaListUl, FaTimes } from 'react-icons/fa'
import './Navbar.css'
import ThemeToggle from '../ThemeToggle/ThemeToggle'
import AccessibilityMenu from '../AccessibilityMenu/AccessibilityMenu'
import BrandMark from '../BrandMark/BrandMark'
import { routines } from '../../data/routines'

interface INavLink { to: string; label: string }

/* Desktop top bar */
const desktopLinks: INavLink[] = [
    { to: '/', label: 'בית' },
    { to: '/routines', label: 'פק"לים' },
    { to: '/vocabulary', label: 'אוצר מילים' },
    { to: '/pronunciation', label: 'הגייה' },
    { to: '/etiquette', label: 'התנהגות' },
    { to: '/arabic-alphabet', label: 'אלפבית' },
]

/* Phone bottom tab bar (the fourth tab opens the full menu) */
const tabs: { to: string; label: string; Icon: IconType }[] = [
    { to: '/', label: 'בית', Icon: FaHome },
    { to: '/routines', label: 'פק"לים', Icon: FaListUl },
    { to: '/vocabulary', label: 'מילים', Icon: FaBook },
]

/* Full menu, grouped */
const menuGroups: { title: string; links: INavLink[] }[] = [
    { title: 'פק"לים', links: routines.map(r => ({ to: r.to, label: r.name })) },
    {
        title: 'ללמוד',
        links: [
            { to: '/vocabulary', label: 'אוצר מילים' },
            { to: '/pronunciation', label: 'מדריך הגייה' },
            { to: '/etiquette', label: 'התנהגות מכבדת' },
            { to: '/arabic-alphabet', label: 'האלפבית הערבי' },
            { to: '/dialect', label: 'ניבים ולהגים' },
        ],
    },
    {
        title: 'האתר',
        links: [
            { to: '/DevPage', label: 'אודות' },
            { to: '/contact', label: 'צור קשר' },
            { to: '/accessibility', label: 'הצהרת נגישות' },
            { to: '/privacy', label: 'מדיניות פרטיות' },
        ],
    },
]

const ROUTINE_PATHS = routines.map(r => r.to)

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)
    const menuButtonRef = useRef<HTMLButtonElement>(null)
    const menuRef = useRef<HTMLDivElement>(null)
    const location = useLocation()

    // close the menu whenever the page changes
    useEffect(() => {
        setMenuOpen(false)
    }, [location.pathname])

    // Escape closes and returns focus; opening moves focus into the menu
    useEffect(() => {
        if (!menuOpen) return
        menuRef.current?.querySelector<HTMLElement>('a, button')?.focus()
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setMenuOpen(false)
                menuButtonRef.current?.focus()
            }
        }
        document.addEventListener('keydown', onKey)
        return () => document.removeEventListener('keydown', onKey)
    }, [menuOpen])

    // the "פק"לים" tab stays highlighted inside any routine page
    const routinesActive = ROUTINE_PATHS.includes(location.pathname)

    return (
        <>
            <header className="topbar">
                <div className="topbar__inner">
                    <Link to="/" className="topbar__brand">
                        <BrandMark size={42} className="topbar__logo" />
                        <span className="topbar__name">
                            פק"ל ערבית
                            <span className="topbar__unit">ללוחמים</span>
                        </span>
                    </Link>

                    <nav className="topbar__nav" aria-label="ניווט ראשי">
                        <ul>
                            {desktopLinks.map(link => (
                                <li key={link.to}>
                                    <NavLink
                                        to={link.to}
                                        end={link.to === '/'}
                                        className={({ isActive }) =>
                                            `topbar__link ${isActive || (link.to === '/routines' && routinesActive) ? 'active' : ''}`
                                        }
                                    >
                                        {link.label}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="nav-tools">
                        <AccessibilityMenu />
                        <ThemeToggle />
                    </div>
                </div>
            </header>

            {/* Phones: thumb-reach navigation at the bottom of the screen */}
            <nav className="tabbar" aria-label="ניווט מהיר">
                <ul>
                    {tabs.map(({ to, label, Icon }) => (
                        <li key={to}>
                            <NavLink
                                to={to}
                                end={to === '/'}
                                className={({ isActive }) =>
                                    `tabbar__item ${isActive || (to === '/routines' && routinesActive) ? 'is-active' : ''}`
                                }
                            >
                                <Icon aria-hidden="true" />
                                <span>{label}</span>
                            </NavLink>
                        </li>
                    ))}
                    <li>
                        <button
                            ref={menuButtonRef}
                            type="button"
                            className={`tabbar__item ${menuOpen ? 'is-active' : ''}`}
                            aria-expanded={menuOpen}
                            aria-controls="site-menu"
                            onClick={() => setMenuOpen(open => !open)}
                        >
                            {menuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
                            <span>{menuOpen ? 'סגירה' : 'תפריט'}</span>
                        </button>
                    </li>
                </ul>
            </nav>

            {menuOpen && (
                <>
                    <div className="site-menu__backdrop" onClick={() => setMenuOpen(false)} aria-hidden="true" />
                    <div id="site-menu" className="site-menu" ref={menuRef}>
                        <h2 className="site-menu__title">תפריט</h2>
                        {menuGroups.map(group => (
                            <section key={group.title} className="site-menu__group" aria-label={group.title}>
                                <h3 className="site-menu__group-title">{group.title}</h3>
                                <ul>
                                    {group.links.map(link => (
                                        <li key={link.to}>
                                            <NavLink to={link.to} className="site-menu__link">{link.label}</NavLink>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        ))}
                    </div>
                </>
            )}
        </>
    )
}
