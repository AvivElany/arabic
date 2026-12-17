import { Link } from 'react-router-dom'
import Title from '../../components/Title/Title'
import { siteInfo } from '../../config/siteInfo'
import '../Legal.css'

export default function PrivacyPolicy() {
    return (
        <div className="legal-page">
            <Title title="מדיניות פרטיות" />
            <p className="legal-meta">עודכנה לאחרונה: {siteInfo.privacyPolicyUpdated}</p>

            <section aria-labelledby="privacy-general">
                <h2 id="privacy-general">כללי</h2>
                <p>
                    אתר {siteInfo.siteName} (&quot;האתר&quot;) מופעל בהתנדבות על ידי {siteInfo.owner}. אנו מכבדים את
                    פרטיותך ופועלים בהתאם לחוק הגנת הפרטיות, התשמ&quot;א-1981, ולתקנות שהותקנו מכוחו. מדיניות זו מסבירה
                    איזה מידע נאסף באתר, למה הוא משמש, למי הוא מועבר ומה הזכויות שלך.
                </p>
                <p>
                    ניתן לגלוש בכל תכני האתר <strong>בלי למסור שום מידע אישי</strong>. באתר אין הרשמה, אין עוגיות (Cookies),
                    ואין כלים לניתוח גלישה, למעקב או לפרסום.
                </p>
            </section>

            <section aria-labelledby="privacy-collected">
                <h2 id="privacy-collected">איזה מידע נאסף</h2>
                <ul>
                    <li>
                        <strong>טופס צור קשר:</strong> אם בחרת לפנות אלינו, נאספים השם, כתובת הדואר האלקטרוני, תוכן ההודעה,
                        ומספר טלפון (רשות).
                    </li>
                    <li>
                        <strong>מידע טכני:</strong> שרת האחסון של האתר (Vercel) רושם באופן אוטומטי מידע טכני בסיסי, כגון
                        כתובת IP, סוג הדפדפן ושעת הביקור, לצורכי אבטחה ותפעול תקין.
                    </li>
                    <li>
                        <strong>העדפות תצוגה במכשיר שלך:</strong> מצב כהה/בהיר והגדרות הנגישות נשמרים באחסון המקומי של
                        הדפדפן (localStorage), וסימון שמסך הפתיחה כבר הוצג נשמר עד לסגירת הדפדפן (sessionStorage).
                        מידע זה נשאר במכשיר שלך בלבד ואינו נשלח אלינו. ניתן למחוק אותו בכל עת דרך הגדרות הדפדפן.
                    </li>
                </ul>
            </section>

            <section aria-labelledby="privacy-purpose">
                <h2 id="privacy-purpose">מטרות השימוש במידע</h2>
                <p>
                    המידע שנמסר בטופס צור קשר משמש אך ורק כדי לקרוא את פנייתך, להשיב לה ולשפר את תכני האתר בעקבותיה.
                    איננו משתמשים בו לדיוור, לפרסום או לכל מטרה אחרת, ואיננו מוכרים אותו.
                </p>
            </section>

            <section aria-labelledby="privacy-consent">
                <h2 id="privacy-consent">מסירת המידע והסכמה</h2>
                <p>
                    אין חובה חוקית למסור לנו מידע כלשהו. מסירת הפרטים בטופס צור קשר תלויה ברצונך ובהסכמתך בלבד, והיא
                    נעשית בסימון תיבת ההסכמה שבטופס. בלי הפרטים לא נוכל לחזור אליך.
                </p>
                <p className="legal-note">
                    אין לשלוח בטופס מידע מסווג, מבצעי או מודיעיני, ואין למסור פרטים מזהים של אנשים אחרים.
                </p>
            </section>

            <section aria-labelledby="privacy-transfer">
                <h2 id="privacy-transfer">העברת מידע לצדדים שלישיים</h2>
                <p>המידע מועבר רק לספקי שירות הנחוצים להפעלת האתר:</p>
                <ul>
                    <li>
                        <strong>Formspree</strong>: שירות שמקבל את פניות טופס צור קשר ומעביר אותן אלינו בדואר אלקטרוני.
                        השירות פועל משרתים בארצות הברית.
                    </li>
                    <li>
                        <strong>Vercel</strong>: שירות אחסון האתר, הפועל משרתים בארצות הברית ובמדינות נוספות.
                    </li>
                </ul>
                <p>
                    הגופנים באתר מאוחסנים בשרת האתר עצמו, כך שהגלישה אינה שולחת בקשות לשירותים חיצוניים כגון Google Fonts.
                    לא נעביר את המידע לגורם אחר, אלא אם נידרש לכך על פי דין.
                </p>
            </section>

            <section aria-labelledby="privacy-security">
                <h2 id="privacy-security">אבטחת מידע ושמירתו</h2>
                <p>
                    התקשורת עם האתר מוצפנת (HTTPS). פניות נשמרות רק כל עוד הן נחוצות לטיפול בהן ונמחקות לאחר מכן.
                    עם זאת, אין אפשרות להבטיח הגנה מוחלטת מפני חדירה למערכות מידע.
                </p>
            </section>

            <section aria-labelledby="privacy-rights">
                <h2 id="privacy-rights">הזכויות שלך</h2>
                <ul>
                    <li>לעיין במידע שנשמר עליך (סעיף 13 לחוק הגנת הפרטיות).</li>
                    <li>לבקש לתקן מידע שאינו נכון, שלם, ברור או מעודכן, או למחוק אותו (סעיף 14 לחוק).</li>
                    <li>לחזור בך מהסכמתך ולבקש שנמחק את פנייתך.</li>
                </ul>
                <p>
                    לממוש זכויות אלה ניתן לפנות אלינו דרך <Link to={siteInfo.contactFormPath}>טופס צור קשר</Link>
                    {siteInfo.email && (
                        <> או בדואר אלקטרוני: <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a></>
                    )}
                    . נשיב לפנייה בתוך 30 יום.
                </p>
            </section>

            <section aria-labelledby="privacy-changes">
                <h2 id="privacy-changes">שינויים במדיניות</h2>
                <p>
                    ייתכן שנעדכן מדיניות זו מעת לעת. תאריך העדכון האחרון מופיע בראש העמוד, ושינוי מהותי יפורסם באתר.
                </p>
            </section>
        </div>
    )
}
