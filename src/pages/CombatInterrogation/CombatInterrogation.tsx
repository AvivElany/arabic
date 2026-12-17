import '../Routine.css'
import './CombatInterrogation.css'
import PageHeader from '../../components/PageHeader/PageHeader'
import Board from '../../components/Board/Board'
import { interrogation } from '../../data/interrogation'

const sentenceCount = interrogation.reduce((sum, c) => sum + c.words.length, 0)

export default function CombatInterrogation() {
    return (
        <div className="routine-page combat-interrogation">
            <PageHeader title="תשאול קרבי" count={sentenceCount}>
                <p>
                    כלי מבצעי לאיסוף מידע ראשוני וממוקד מיד לאחר תפיסת חשוד, מפגש עם מקומי או מעצר –
                    כדי להפיק תובנות שיכולות להשפיע על המשך הפעולה, מיד או בטווח הקרוב.
                </p>
            </PageHeader>

            <div className="ci-grid">
                <section className="ci-card" aria-labelledby="ci-principles">
                    <h2 id="ci-principles" className="ci-card__title">יסודות התשאול הקרבי</h2>
                    <dl className="ci-principles">
                        <div><dt>יצירת קשר ראשוני</dt><dd>סביבה בטוחה יחסית ומבוססת שליטה, בלי להפעיל כוח מיותר.</dd></div>
                        <div><dt>זיהוי ורישום</dt><dd>בירור זהות הנחקר – שם, גיל, שיוך ארגוני, כפר מגורים.</dd></div>
                        <div><dt>שאלות ממוקדות</dt><dd>קצרות, ישירות ולעניין: "איפה נשמרים אמצעי הלחימה?", "מי אחראי על האירוע?"</dd></div>
                        <div><dt>שפת גוף ותגובה</dt><dd>היסוסים, תנועות עיניים והתנהגות כללית של הנחקר.</dd></div>
                        <div><dt>תיעוד מהיר</dt><dd>רישום או הקלטה של המידע להעברה לגורמי מודיעין.</dd></div>
                    </dl>
                </section>

                <section className="ci-card" aria-labelledby="ci-importance">
                    <h2 id="ci-importance" className="ci-card__title">למה זה חשוב לכוח הלוחם</h2>
                    <p>בשטח אין זמן להמתין לאנשי מודיעין. לוחם שמיומן בתשאול קרבי יכול להוציא מידע על:</p>
                    <ul className="ci-list">
                        <li>מיקום אמל"ח מוסתר</li>
                        <li>זהות מבוקשים</li>
                        <li>כוונות לביצוע פח"ע</li>
                        <li>מבנה ארגוני של חוליות</li>
                        <li>התרעה על מארבים או מטענים</li>
                    </ul>
                    <p>היכולת לשאול נכון, לזהות מידע מהותי ולשמור על שליטה – נותנת יתרון משמעותי ללוחם ולצוות.</p>
                </section>
            </div>

            {interrogation.map(group => (
                <section key={group.category} className="routine-section" aria-label={group.category}>
                    <h2 className="routine-section__title">{group.category}</h2>
                    <Board data={group.words} label={group.category} />
                </section>
            ))}
        </div>
    );
}
