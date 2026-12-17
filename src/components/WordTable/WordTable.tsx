import './WordTable.css'
import { useId } from 'react'
import { highlightMatch } from '../../utils/searchText'

export interface IWord {
    hebrew: string;
    taatik: string;
    arabic: string;
    english: string;
}

interface IWordTableProps {
    words: IWord[];
    category: string;
    /** first-contact category: gets the "חיוני בשטח" badge */
    essential?: boolean;
    /** search term to highlight */
    highlight?: string;
}

/*
 * Desktop: a regular table. Phones: every row becomes a "field card"
 * (Hebrew + Arabic on top, the transliteration to say out loud in large type, English below).
 * The explicit ARIA roles keep table semantics for screen readers even when CSS changes
 * the display of rows and cells on small screens.
 */
export default function WordTable({ words, category, essential = false, highlight = '' }: IWordTableProps) {
    const titleId = `wordtable-${useId()}`;
    const hl = (text: string) => highlightMatch(text, highlight);

    return (
        <section className={`WordTable ${essential ? 'WordTable--essential' : ''}`} aria-labelledby={titleId}>
            <header className="WordTable__header">
                <h2 id={titleId} className="WordTable__title">{category}</h2>
                <div className="WordTable__meta">
                    {essential && <span className="WordTable__badge">חיוני בשטח</span>}
                    <span className="WordTable__count">{words.length} מילים</span>
                </div>
            </header>

            <table className="WordTable__table" role="table" aria-labelledby={titleId}>
                <thead role="rowgroup">
                    <tr role="row">
                        <th role="columnheader" scope="col" className="WordTable__th--hebrew">עברית</th>
                        <th role="columnheader" scope="col" className="WordTable__th--taatik">איך אומרים</th>
                        <th role="columnheader" scope="col" className="WordTable__th--arabic">ערבית</th>
                        <th role="columnheader" scope="col" className="WordTable__th--english">English</th>
                    </tr>
                </thead>
                <tbody role="rowgroup">
                    {words.map((word, index) => (
                        <tr role="row" key={`${word.hebrew}-${index}`} className="WordTable__row">
                            <td role="cell" className="WordTable__cell WordTable__cell--hebrew">{hl(word.hebrew)}</td>
                            <td role="cell" className="WordTable__cell WordTable__cell--taatik">
                                <span className="WordTable__label" aria-hidden="true">אומרים:</span>
                                {hl(word.taatik)}
                            </td>
                            <td role="cell" className="WordTable__cell WordTable__cell--arabic" lang="ar" dir="rtl">{hl(word.arabic)}</td>
                            <td role="cell" className="WordTable__cell WordTable__cell--english" lang="en" dir="ltr">{hl(word.english)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    )
}
