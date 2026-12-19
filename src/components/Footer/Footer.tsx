import { Link } from 'react-router-dom'
import './Footer.css'
import { routines } from '../../data/routines'

const resources = [
    { href: 'https://milon.madrasafree.com/', label: 'מילון ערבי-עברי' },
    { href: 'https://www.arabic-keyboard.org/', label: 'מקלדת ערבית' },
    { href: 'https://he.wikipedia.org/wiki/%D7%A2%D7%A8%D7%91%D7%99%D7%AA', label: 'ערבית - ויקיפדיה' },
    { href: 'https://he.wikibooks.org/wiki/%D7%A2%D7%A8%D7%91%D7%99%D7%AA', label: 'שיעורי ערבית - ויקיספר' },
]

export default function Footer() {

    return (
        <footer className="Footer">
            <div className="footer__inner">
                <div className="footer__about">
                    <p className="footer__brand">פק"ל ערבית ללוחמים</p>
                    <p>הפרויקט נוצר באהבה גדולה ובהתנדבות, ומיועד לכם ובשבילכם. גם אם עזר במעט - מילא את ייעודו.</p>
                    <p className="footer__warning">אין להזין באתר מידע מסווג.</p>
                </div>

                <nav className="footer__col" aria-labelledby="footer-routines">
                    <h2 id="footer-routines" className="footer-heading">פק"לים</h2>
                    <ul>
                        {routines.map(r => <li key={r.to}><Link to={r.to}>{r.name}</Link></li>)}
                        <li><Link to="/vocabulary">אוצר מילים</Link></li>
                        <li><Link to="/pronunciation">מדריך הגייה</Link></li>
                        <li><Link to="/etiquette">התנהגות מכבדת</Link></li>
                        <li><Link to="/arabic-alphabet">האלפבית הערבי</Link></li>
                        <li><Link to="/dialect">ניבים ולהגים</Link></li>
                    </ul>
                </nav>

                <nav className="footer__col" aria-labelledby="footer-resources">
                    <h2 id="footer-resources" className="footer-heading">מקורות נוספים</h2>
                    <ul>
                        {resources.map(r => (
                            <li key={r.href}>
                                <a href={r.href} target="_blank" rel="noopener noreferrer">
                                    {r.label}<span className="sr-only"> (נפתח בחלון חדש)</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <nav className="footer__col" aria-labelledby="footer-site">
                    <h2 id="footer-site" className="footer-heading">האתר</h2>
                    <ul>
                        <li><Link to="/DevPage">אודות</Link></li>
                        <li><Link to="/contact">צור קשר</Link></li>
                        <li><Link to="/accessibility">הצהרת נגישות</Link></li>
                        <li><Link to="/privacy">מדיניות פרטיות</Link></li>
                    </ul>
                </nav>
            </div>

            <div className="footer__credits">
                <p>
                    © {new Date().getFullYear()} כל הזכויות שמורות ל<Link to="/DevPage">אביב אילני</Link>, מפתח פולסטאק
                </p>
            </div>
        </footer>
    )
}
