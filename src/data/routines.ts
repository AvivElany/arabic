import { checkpost, mashtuba } from './checkpost'
import { suspect } from './suspect'
import { arrest } from './arrest'
import { interrogation } from './interrogation'
import { vocabulary } from './vocabulary'
import { mapping, traffic, curfew, medical, type IFieldRoutine } from './fieldRoutines'
import type { ISentenceData } from '../components/Board/Board'

export interface IRoutine {
    to: string;
    /** short name for navigation */
    short: string;
    name: string;
    description: string;
    count: number;
}

const fromField = ({ to, short, name, description, sentences }: IFieldRoutine): IRoutine =>
    ({ to, short, name, description, count: sentences.length })

const interrogationCount = interrogation.reduce((sum, c) => sum + c.words.length, 0)

/** The operational routines ("פק"לים"), in the order a soldier usually meets them */
export const routines: IRoutine[] = [
    {
        to: '/checkpost',
        short: 'מחסום',
        name: "צ'קפוסט",
        description: 'תשאול ראשוני בחסם רגלי או רכבים, ומה עושים עם רכב חשוד.',
        count: checkpost.length + mashtuba.length,
    },
    fromField(traffic),
    {
        to: '/suspect',
        short: 'חשוד',
        name: 'נוהל מעצר חשוד',
        description: 'עצירה מרחוק, הרמת ידיים וחיפוש על הגוף.',
        count: suspect.length,
    },
    {
        to: '/arrest',
        short: 'מעצר',
        name: 'מעצר מבוקש',
        description: 'עבודה מול בעל הבית ושליטה בבני הבית.',
        count: arrest.length,
    },
    fromField(mapping),
    {
        to: '/combat-interrogation',
        short: 'תשאול',
        name: 'תשאול קרבי',
        description: 'שם, כתובת, מי עוד בבית ושאלות ממוקדות.',
        count: interrogationCount,
    },
    fromField(curfew),
    fromField(medical),
]

export const vocabularyWordCount = vocabulary.reduce((sum, c) => sum + c.words.length, 0)

/** Words and phrases for the very first encounter (the "חיוני בשטח" categories) */
export const essentialPhrases: ISentenceData[] = vocabulary
    .filter(c => c.essential)
    .flatMap(c => c.words)

/** The ten phrases a soldier should know before the first encounter */
const FIRST_TEN = [
    'שלום', 'עצור!', 'אל תזוז!', 'הרם ידיים!', 'בוא לפה!',
    'תעודת זהות', 'שב', 'תירגע', 'אל תפחד', 'לא הבנתי',
]

export const firstPhrases: ISentenceData[] = FIRST_TEN
    .map(hebrew => essentialPhrases.find(w => w.hebrew === hebrew))
    .filter((w): w is ISentenceData => w !== undefined)

/** Same phrase all day, a different one each day */
export function phraseOfTheDay(date = new Date()): ISentenceData {
    const start = new Date(date.getFullYear(), 0, 0)
    const day = Math.floor((date.getTime() - start.getTime()) / 86_400_000)
    return essentialPhrases[day % essentialPhrases.length]
}
