import { Link } from 'react-router-dom'
import { FaArrowLeft } from 'react-icons/fa'
import Importance from '../../components/Importance/Importance'
import Meets from '../../components/Meets/Meets'
import RoutineGrid from '../../components/RoutineGrid/RoutineGrid'
import { vocabularyWordCount } from '../../data/routines'
import './Home.css'

export default function Home() {
    return (
        <div className='Home'>
            {/* ---------- Hero ---------- */}
            <section className="home-hero" aria-labelledby="home-title">
                <div className="home-hero__text">
                    <p className="home-hero__eyebrow">ערבית מבצעית ללוחמים</p>
                    <h1 id="home-title" className="home-hero__title">המשפט הנכון,<br />ברגע הנכון.</h1>
                    <p className="home-hero__lead">
                        פק"לים מוכנים לכל שגרה מבצעית ואוצר מילים שימושי, עם תעתיק לעברית שאפשר להגיד בקול כבר בפעם הראשונה.
                    </p>
                    <div className="home-hero__actions">
                        <Link to="/routines" className="btn-field btn-field--amber">לכל הפק"לים</Link>
                        <Link to="/vocabulary" className="btn-field btn-field--outline">אוצר מילים</Link>
                    </div>
                </div>
            </section>

            <Importance />
            <Meets />

            {/* ---------- Learn ---------- */}
            <section className="home-section" aria-labelledby="learn-title">
                <h2 id="learn-title" className="home-section__title">ללמוד לעומק</h2>
                <ul className="learn-links">
                    <li>
                        <Link to="/vocabulary" className="learn-link learn-link--primary">
                            <span className="learn-link__text">
                                <span className="learn-link__name">אוצר מילים</span>
                                <span className="learn-link__desc">{vocabularyWordCount} מילים, לפי נושאים</span>
                            </span>
                            <FaArrowLeft aria-hidden="true" />
                        </Link>
                    </li>
                    <li>
                        <Link to="/arabic-alphabet" className="learn-link">
                            <span className="learn-link__text">
                                <span className="learn-link__name">האלפבית הערבי</span>
                                <span className="learn-link__desc">כל האותיות מול העברית</span>
                            </span>
                            <FaArrowLeft aria-hidden="true" />
                        </Link>
                    </li>
                    <li>
                        <Link to="/pronunciation" className="learn-link">
                            <span className="learn-link__text">
                                <span className="learn-link__name">מדריך הגייה</span>
                                <span className="learn-link__desc">איך אומרים ח, ע, ק ושאר האותיות הקשות</span>
                            </span>
                            <FaArrowLeft aria-hidden="true" />
                        </Link>
                    </li>
                    <li>
                        <Link to="/etiquette" className="learn-link">
                            <span className="learn-link__text">
                                <span className="learn-link__name">התנהגות מכבדת</span>
                                <span className="learn-link__desc">ברכות, נשים, רמדאן ומחוות</span>
                            </span>
                            <FaArrowLeft aria-hidden="true" />
                        </Link>
                    </li>
                    <li>
                        <Link to="/dialect" className="learn-link">
                            <span className="learn-link__text">
                                <span className="learn-link__name">הניב המדובר</span>
                                <span className="learn-link__desc">ההבדל בין ערבית ספרותית למדוברת</span>
                            </span>
                            <FaArrowLeft aria-hidden="true" />
                        </Link>
                    </li>
                </ul>
            </section>

            {/* ---------- Routines ---------- */}
            <section className="home-section" aria-labelledby="routines-title">
                <div className="home-section__head">
                    <h2 id="routines-title" className="home-section__title">פק"לים לפי שגרה</h2>
                    <Link to="/routines" className="home-section__more">כל הפק"לים <FaArrowLeft aria-hidden="true" /></Link>
                </div>
                <RoutineGrid />
            </section>
        </div>
    )
}
