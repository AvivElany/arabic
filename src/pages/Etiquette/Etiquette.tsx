import '../Routine.css'
import './Etiquette.css'
import PageHeader from '../../components/PageHeader/PageHeader'
import Board from '../../components/Board/Board'
import type { ISentenceData } from '../../components/Board/Board'

/* Greetings have a fixed answer: knowing it shows respect and calms the encounter */
const greetings: ISentenceData[] = [
    { hebrew: 'שלום עליכם', taatik: 'אִל-סַלַאמוּ עַלֵיכּוּם', arabic: 'السلام عليكم', answer: 'וּעַלֵיכּוּם אִל-סַלַאם' },
    { hebrew: 'שלום (פשוט)', taatik: 'מַרְחַבַּא', arabic: 'مرحبا', answer: 'מַרְחַבְּתֵין' },
    { hebrew: 'בוקר טוב', taatik: "צַבַּאח אִל-ח'ֵיר", arabic: 'صباح الخير', answer: 'צַבַּאח אִל-נוּר' },
    { hebrew: 'ערב טוב', taatik: "מַסַא אִל-ח'ֵיר", arabic: 'مسا الخير', answer: 'מַסַא אִל-נוּר' },
    { hebrew: 'כוח! (למי שעובד)', taatik: 'יַעְטִיכּ אִל-עַאפְיֶה', arabic: 'يعطيك العافية', answer: 'אַללַּה יְעַאפִיכּ' },
    { hebrew: 'תודה', taatik: 'שֻכְּרַן', arabic: 'شكرا', answer: 'עַפְוַאן' },
    { hebrew: 'רמדאן שמח', taatik: 'רַמַדַ\'אן כַּרִים', arabic: 'رمضان كريم', answer: 'אַללַּה אַכְּרַם' },
    { hebrew: 'חג שמח', taatik: 'עִיד מֻבַּארַכּ', arabic: 'عيد مبارك', answer: 'עַלֵינַא וּעַלֵיכּ' },
]

interface ITopic { title: string; points: string[] }

const topics: ITopic[] = [
    {
        title: 'פנייה ושיחה',
        points: [
            'לפתוח ב"שלום" לפני שאלה או פקודה, כשהמצב מאפשר. זה מקצר את המפגש, לא מאריך אותו.',
            'לדבר לאט, בטון רגוע ובמשפטים קצרים. צעקה מובנת פחות, לא יותר.',
            'למבוגר פונים בכבוד: "יַא חַאג\'" (למי שעלה לרגל או סתם לאדם מבוגר) או "יַא עַמִּי" (דוד).',
            'לפנות קודם לבעל הבית או למבוגר במשפחה, ודרכו לשאר בני הבית.',
        ],
    },
    {
        title: 'נשים',
        points: [
            'לפנות לאישה דרך בן משפחה כשאפשר, ולא לגעת בה.',
            'לפני כניסה לחדר, לתת לנשים כמה שניות להתכסות.',
            'בדיקה של אישה – רק לפי הנהלים שקיבלתם, ובצניעות ככל האפשר.',
        ],
    },
    {
        title: 'בבית ובמקומות דת',
        points: [
            'לא לדרוך על שטיח תפילה ולא להניח ספר קוראן על הרצפה או מתחת לחפצים.',
            'במסגד מורידים נעליים, כשאין לכך מניעה מבצעית.',
            'להימנע מנזק מיותר לרכוש. משפחה זוכרת באיזה מצב השאירו לה את הבית.',
        ],
    },
    {
        title: 'רמדאן',
        points: [
            'בשעות היום לא לאכול, לשתות או לעשן מול האוכלוסייה כשאפשר להימנע מזה.',
            'לפני השקיעה התנועה בכבישים לחוצה (כולם ממהרים לארוחת השבירה, האִפְטַאר), ואחריה הרחובות שקטים.',
            'כדאי להגדיל את הסבלנות: הצום מעייף, גם את מי שעומד מולך.',
        ],
    },
    {
        title: 'מחוות',
        points: [
            'לא לקרוא למישהו עם אצבע מכופפת כלפי מעלה. קוראים עם כף יד כלפי מטה ותנועה פנימה.',
            'להימנע מלהפנות כף רגל או סוליית נעל לעבר אדם.',
            'לתת ולקבל חפצים ביד ימין.',
            'אצבעות מאוחדות כלפי מעלה (כמו "רגע" בעברית) פירושן "חכה" – אותה תנועה.',
        ],
    },
]

export default function Etiquette() {
    return (
        <div className="routine-page">
            <PageHeader title="התנהגות מכבדת" back={{ to: '/', label: 'דף הבית' }}>
                <p>
                    כמה הרגלים קטנים שמורידים חיכוך במפגש עם האוכלוסייה. הם לא באים על חשבון הנהלים והביטחון, אלא לצידם.
                </p>
            </PageHeader>

            <ul className="etq-topics">
                {topics.map(topic => (
                    <li key={topic.title} className="etq-topic">
                        <h2 className="etq-topic__title">{topic.title}</h2>
                        <ul className="etq-topic__points">
                            {topic.points.map(point => <li key={point}>{point}</li>)}
                        </ul>
                    </li>
                ))}
            </ul>

            <section className="routine-section" aria-labelledby="greet-title">
                <h2 id="greet-title" className="routine-section__title">ברכות והתשובה שלהן</h2>
                <p className="routine-section__lead">לכל ברכה יש תשובה קבועה. בכל כרטיס כתוב גם מה עונים.</p>
                <Board data={greetings} label="ברכות ותשובות" />
            </section>
        </div>
    )
}
