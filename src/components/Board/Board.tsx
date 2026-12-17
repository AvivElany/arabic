import './Board.css'
import Sentence from '../Sentence/Sentence';

export interface ISentenceData {
    hebrew: string;
    taatik: string;
    arabic: string;
    english?: string;
    notice?: string;
    /** the fixed reply to a greeting, as transliteration */
    answer?: string;
}

interface IBoardProps {
    data: ISentenceData[];
    /** label for screen readers, e.g. the routine's name */
    label?: string;
}

export default function Board(props: IBoardProps) {

    return (
        <ul className='Board' aria-label={props.label}>
            {props.data.map((item, index) => (
                <li key={`${item.hebrew}-${index}`} className='board-item'>
                    <Sentence
                        hebrew={item.hebrew}
                        taatik={item.taatik}
                        arabic={item.arabic}
                        english={item.english}
                        notice={item.notice}
                        answer={item.answer}
                    />
                </li>
            ))}
        </ul>
    )
}
