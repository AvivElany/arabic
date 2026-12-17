import '../Routine.css'
import './Pronunciation.css'
import { Link } from 'react-router-dom'
import PageHeader from '../../components/PageHeader/PageHeader'
import SpeakButton from '../../components/SpeakButton/SpeakButton'

interface ISound {
    letter: string
    name: string
    /** how the letter is written in the site's Hebrew transliteration */
    written: string
    how: string
    example: { arabic: string; taatik: string; hebrew: string }
}

/* The sounds Hebrew speakers usually get wrong, hardest first */
const sounds: ISound[] = [
    {
        letter: 'ع', name: 'עין', written: 'ע',
        how: 'לחיצה קצרה של הגרון, כמו "אה" חנוק. לא לבלוע אותה ולא להפוך אותה לאל"ף.',
        example: { arabic: 'عمرك', taatik: 'עֻמְרַכּ', hebrew: 'הגיל שלך' },
    },
    {
        letter: 'ح', name: 'חא', written: 'ח',
        how: 'נשיפה חזקה מאמצע הגרון, בלי החיכוך של כ\'. כמו ח\' של דוברי עברית מבוגרים.',
        example: { arabic: 'مرحبا', taatik: 'מַרְחַבַּא', hebrew: 'שלום' },
    },
    {
        letter: 'خ', name: 'ח\'א', written: "ח'",
        how: 'החי"ת הרגילה של רוב הישראלים, עם חיכוך בחלק האחורי של הפה.',
        example: { arabic: 'خلص', taatik: "ח'ַלַץ", hebrew: 'מספיק / נגמר' },
    },
    {
        letter: 'غ', name: 'ע\'ין', written: "ע'",
        how: 'כמו הרי"ש הישראלית, מהגרון. נשמעת כמו ר\' "מגורגרת".',
        example: { arabic: 'غرفة', taatik: "עֻ'רְפֶה", hebrew: 'חדר' },
    },
    {
        letter: 'ق', name: 'קאף', written: 'א או ק',
        how: 'בעיר נהגית כעצירה בגרון (א), ולכן כתוב בתעתיק א: "אַדֵּיש". בכפרים ובחברון שומעים ק עמוקה.',
        example: { arabic: 'قديش', taatik: 'אַדֵּיש', hebrew: 'כמה' },
    },
    {
        letter: 'ر', name: 'רא', written: 'ר',
        how: 'ר\' מתגלגלת בקצה הלשון, כמו בערבית או ברוסית. לא ר\' גרונית.',
        example: { arabic: 'ارجع', taatik: "אִרְגַ'ע", hebrew: 'תחזור' },
    },
    {
        letter: 'ج', name: 'ג\'ים', written: "ג'",
        how: 'כמו ג\' ב"ג\'ינס".',
        example: { arabic: 'جيب', taatik: "גִ'יבּ", hebrew: 'תביא' },
    },
    {
        letter: 'ص', name: 'צאד', written: 'צ',
        how: 'ס\' "כבדה": הלשון נמוכה והפה מעוגל. בתעתיק היא כתובה צ, אבל אומרים ס ולא צ.',
        example: { arabic: 'صباح', taatik: 'צַבַּאח', hebrew: 'בוקר' },
    },
    {
        letter: 'ط', name: 'טא', written: 'ט',
        how: 'ת\' "כבדה", עם אותה תנוחת פה של הצאד.',
        example: { arabic: 'طاولة', taatik: 'טַאוְלֶה', hebrew: 'שולחן' },
    },
    {
        letter: 'ض', name: 'דאד', written: "ד'",
        how: 'ד\' "כבדה". זו האות שנחשבת הכי ערבית, וחשוב פחות לדייק בה: ד\' רגילה תובן.',
        example: { arabic: 'ضوّي', taatik: "דַ'וִּי", hebrew: 'תדליק אור' },
    },
    {
        letter: 'ث', name: 'ת\'א', written: "ת'",
        how: 'כמו th ב-think. במדוברת שומעים אותה הרבה פעמים כ-ת.',
        example: { arabic: 'ثانية', taatik: "תַ'אנְיֶה", hebrew: 'שנייה' },
    },
    {
        letter: 'ه', name: 'הא', written: 'ה',
        how: 'ה\' שנשמעת תמיד, גם באמצע ובסוף מילה. לא לבלוע אותה כמו בעברית.',
        example: { arabic: 'هون', taatik: 'הוֹן', hebrew: 'כאן' },
    },
]

export default function Pronunciation() {
    return (
        <div className="routine-page">
            <PageHeader title="מדריך הגייה" back={{ to: '/', label: 'דף הבית' }}>
                <p>
                    התעתיק בעברית מתקרב לערבית, אבל כמה צלילים אין בעברית בכלל. כאן מוסבר איך לומר אותם, ואיך הם כתובים בתעתיק שבאתר.
                </p>
            </PageHeader>

            <section className="routine-section" aria-labelledby="read-title">
                <h2 id="read-title" className="routine-section__title">איך לקרוא את התעתיק</h2>
                <ul className="pron-tips">
                    <li><strong>גרש אחרי אות</strong> מסמן צליל אחר: ח' (خ), ע' (غ), ג' (ج), ד' (ض), ת' (ث).</li>
                    <li><strong>הניקוד</strong> מסמן את התנועות. קמץ ופתח הם "אַ", חיריק הוא "אִ", קובוץ הוא "אֻ".</li>
                    <li><strong>דגש</strong> באמצע מילה (כמו הבּ ב"שֻבַּאכּ", חלון) אומר שהעיצור כפול וארוך. בערבית זה משנה משמעות, אז כדאי להחזיק אותו רגע.</li>
                    <li><strong>אִל-</strong> היא ה' הידיעה. לפני חלק מהאותיות (ש, ס, ת, ד, ר, ז, נ) הל' נבלעת: אִל-שֻבַּאכּ נשמע "אִשּ-שֻבַּאכּ".</li>
                </ul>
            </section>

            <section className="routine-section" aria-labelledby="sounds-title">
                <h2 id="sounds-title" className="routine-section__title">הצלילים הקשים</h2>
                <p className="routine-section__lead">מהחשוב לפחות חשוב. את השלוש הראשונות שווה לתרגל בקול.</p>
                <ul className="pron-list">
                    {sounds.map(s => (
                        <li key={s.letter} className="pron-card">
                            <div className="pron-card__head">
                                <span className="pron-card__letter" lang="ar">{s.letter}</span>
                                <span className="pron-card__name">{s.name}</span>
                                <span className="pron-card__written">בתעתיק: <strong>{s.written}</strong></span>
                            </div>
                            <p className="pron-card__how">{s.how}</p>
                            <div className="pron-card__example">
                                <span lang="ar" className="pron-card__ex-ar">{s.example.arabic}</span>
                                <span className="pron-card__ex-taatik">{s.example.taatik}</span>
                                <span className="pron-card__ex-he">({s.example.hebrew})</span>
                                <SpeakButton text={s.example.arabic} label={s.example.hebrew} className="pron-card__speak" />
                            </div>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="routine-section" aria-labelledby="more-title">
                <h2 id="more-title" className="routine-section__title">להמשך</h2>
                <p className="routine-section__lead">
                    יש בטלפון קול ערבי? ליד כל משפט באתר יופיע כפתור השמעה. רוצים לראות את כל האותיות? <Link to="/arabic-alphabet">האלפבית הערבי</Link>.
                    ההבדלים בין האזורים מוסברים ב<Link to="/dialect">עמוד הניבים</Link>.
                </p>
            </section>
        </div>
    )
}
