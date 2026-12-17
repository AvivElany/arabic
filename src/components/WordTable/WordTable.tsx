import './WordTable.css'
import { useId } from 'react'

interface IWord {
    hebrew: string;
    taatik: string;
    arabic: string;
    english: string;
}

interface IWordTableProps {
    words: IWord[];
    category: string;
}

export default function WordTable({ words, category }: IWordTableProps) {
    const titleId = `wordtable-${useId()}`;
    return (
        <div className="WordTable">
            <div className="WordTable__category">
                <h2 id={titleId} className="WordTable__category-title">{category}</h2>
            </div>
            
            <div className="WordTable__container" tabIndex={0} role="region" aria-labelledby={titleId}>
                <table className="WordTable__table" aria-labelledby={titleId}>
                    <thead>
                        <tr>
                            <th scope="col">אנגלית</th>
                            <th scope="col">ערבית</th>
                            <th scope="col">תעתיק</th>
                            <th scope="col">עברית</th>
                        </tr>
                    </thead>
                    <tbody>
                        {words.map((word, index) => (
                            <tr key={index} className="WordTable__row">
                                <td className="WordTable__cell WordTable__cell--english" lang="en" dir="ltr">{word.english}</td>
                                <td className="WordTable__cell WordTable__cell--arabic" lang="ar" dir="rtl">{word.arabic}</td>
                                <td className="WordTable__cell WordTable__cell--taatik">{word.taatik}</td>
                                <td className="WordTable__cell WordTable__cell--hebrew">{word.hebrew}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
