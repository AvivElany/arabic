import { Link } from 'react-router-dom'
import { FaArrowLeft } from 'react-icons/fa'
import Importance from '../../components/Importance/Importance'
import Meets from '../../components/Meets/Meets'
import RoutineGrid from '../../components/RoutineGrid/RoutineGrid'
import Board from '../../components/Board/Board'
import Sentence from '../../components/Sentence/Sentence'
import { firstPhrases, phraseOfTheDay, vocabularyWordCount } from '../../data/routines'
import './Home.css'

export default function Home() {
    const today = phraseOfTheDay();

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
                        <a href="#first-phrases" className="btn-field btn-field--amber">10 משפטים ראשונים</a>
                        <Link to="/routines" className="btn-field btn-field--outline">לכל הפק"לים</Link>
                    </div>
                </div>

                <div className="home-hero__today">
                    <p className="home-hero__today-label">משפט היום</p>
                    <Sentence {...today} />
                </div>
            </section>

            {/* ---------- Routines ---------- */}
            <section className="home-section" aria-labelledby="routines-title">
                <div className="home-section__head">
                    <h2 id="routines-title" className="home-section__title">פק"לים לפי שגרה</h2>
                    <Link to="/routines" className="home-section__more">כל הפק"לים <FaArrowLeft aria-hidden="true" /></Link>
                </div>
                <RoutineGrid />
            </section>

            {/* ---------- First 10 phrases ---------- */}
            <section id="first-phrases" className="home-section" aria-labelledby="first-title">
                <div className="home-section__head">
                    <h2 id="first-title" className="home-section__title">10 משפטים ראשונים</h2>
                    <Link to="/vocabulary" className="home-section__more">לכל המילים <FaArrowLeft aria-hidden="true" /></Link>
                </div>
                <p className="home-section__lead">מה שכדאי לדעת לפני המפגש הראשון. השורה המודגשת היא מה שאומרים בקול.</p>
                <Board data={firstPhrases} label="10 משפטים ראשונים" />
            </section>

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

            <Importance />
            <Meets />
        </div>
    )
}
