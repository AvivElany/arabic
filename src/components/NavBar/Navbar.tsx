import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'
import type { IconType } from 'react-icons'
import './Navbar.css'
import {
    FaHome,
    FaUser,
    FaSearch,
    FaExclamationTriangle,
    FaShieldAlt,
    FaBook,
    FaLanguage,
    FaPhone
} from 'react-icons/fa'

const navItems: { to: string; label: string; Icon: IconType }[] = [
    { to: '/', label: 'עמוד הבית', Icon: FaHome },
    { to: '/DevPage', label: 'אודות', Icon: FaUser },
    { to: '/suspect', label: 'נוהל מעצר חשוד', Icon: FaSearch },
    { to: '/arrest', label: 'מעצר מבוקש', Icon: FaExclamationTriangle },
    { to: '/checkpost', label: "צ'קפוסט", Icon: FaShieldAlt },
    { to: '/vocabulary', label: 'אוצר מילים', Icon: FaBook },
    { to: '/arabic-alphabet', label: 'אלפבית ערבי', Icon: FaLanguage },
    { to: '/contact', label: 'צור קשר', Icon: FaPhone },
]

export default function Navbar() {
    const [isNavOpen, setIsNavOpen] = useState(false);

    const closeNavbar = () => setIsNavOpen(false);
    const toggleNavbar = () => setIsNavOpen(open => !open);

    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary bottom-navbar" data-bs-theme='dark'>
            <div className="container-fluid">
                <Link to="/" className="navbar-brand" onClick={closeNavbar}>
                    <img src="/picture/symbol_white.jpg" alt="logo" className="main-symbol" />
                    <h5 className="nav-name">פק"ל ערבית ללוחמי גדוד 9311</h5>
                </Link>
                <button
                    className="navbar-toggler"
                    type="button"
                    aria-controls="navbarNavDropdown"
                    aria-expanded={isNavOpen}
                    aria-label="Toggle navigation"
                    onClick={toggleNavbar}
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className={`collapse navbar-collapse ${isNavOpen ? 'show' : ''}`} id="navbarNavDropdown">
                    <ul className="navbar-nav">
                        {navItems.map(({ to, label, Icon }) => (
                            <li className="nav-item" key={to}>
                                <NavLink className="nav-link" to={to} end={to === '/'} onClick={closeNavbar}>
                                    {label}
                                    <Icon className="nav-icon" />
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </nav>
    )
}
