import { FaCarSide, FaClipboardList, FaMapMarkedAlt, FaShieldAlt, FaWalking } from 'react-icons/fa'
import { FaHandcuffs } from 'react-icons/fa6'
import type { IconType } from 'react-icons'
import { Link } from 'react-router-dom'
import './Meets.css'

/* Where Arabic meets us in the field; situations with a routine page link to it */
const meets: { label: string; Icon: IconType; to?: string }[] = [
    { label: 'סיורים', Icon: FaCarSide },
    { label: 'מעצרים', Icon: FaHandcuffs, to: '/arrest' },
    { label: 'מיפויים', Icon: FaMapMarkedAlt, to: '/mapping' },
    { label: 'אבטחת צמתים', Icon: FaShieldAlt, to: '/traffic' },
    { label: "צ'קפוסט", Icon: FaClipboardList, to: '/checkpost' },
    { label: 'פטרול בכפרים', Icon: FaWalking },
]

export default function Meets() {
    return (
        <section className='Meets' aria-labelledby="meets-title">
            <h2 id="meets-title" className='meets-title'>איפה הערבית פוגשת אותנו?</h2>
            <ul className="theMeets">
                {meets.map(({ label, Icon, to }) => (
                    <li key={label}>
                        {to ? (
                            <Link to={to} className="meet-item meet-item--link">
                                <Icon className="meet-icon" aria-hidden="true" />
                                <span>{label}</span>
                            </Link>
                        ) : (
                            <span className="meet-item">
                                <Icon className="meet-icon" aria-hidden="true" />
                                <span>{label}</span>
                            </span>
                        )}
                    </li>
                ))}
            </ul>
        </section>
    )
}
