import './Importance.css'

export default function Importance() {

    return (
        <section id='Importance' className='Importance' aria-labelledby="importance-title">
            <h2 id="importance-title">למה ללמוד ערבית?</h2>
            <div className="importance-body">
                <p>לימוד בסיסי של השפה הערבית הוא כלי חיוני עבור לוחמי צה"ל, ובפרט לוחמים שמשרתים בלב אוכלוסייה ערבית. הידע בשפה מאפשר תקשורת ישירה עם האוכלוסייה המקומית, מסייע בהבנת התרבות וההתנהגות, ובכך משפר את היכולת לבצע משימות בצורה יעילה ובטוחה יותר.</p>
                <p>בנוסף, לימוד השפה תורם לפיתוח כישורים אישיים ומקצועיים, כמו הקשבה, הבנה ותקשורת בין-תרבותית – יתרון משמעותי בשדה הקרב ובמפגש עם האוכלוסייה המקומית.</p>
            </div>
            <ul className="importance-facts">
                <li><strong>95%+</strong><span>מהיהודים בישראל אינם דוברים ערבית</span></li>
                <li><strong>כ־20%</strong><span>מאוכלוסיית ישראל דוברת ערבית</span></li>
                <li><strong>כ־420 מיליון</strong><span>דוברי ערבית בעולם, ב־22 מדינות</span></li>
            </ul>
        </section>
    )
}
