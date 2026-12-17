import './Board.css'
import Sentence from '../Sentence/Sentence';

export interface ISentenceData {
    hebrew: string;
    taatik: string;
    arabic: string;
    english?: string;
    notice?: string;
}

interface IBoardProps {
    data: ISentenceData[];
}

export default function Board(props: IBoardProps) {

    return (
        <div className='Board'>
            {props.data.map((item, index) => (
                <div key={index} className='board-item'>
                    <Sentence
                        hebrew={item.hebrew}
                        taatik={item.taatik}
                        arabic={item.arabic}
                        english={item.english}
                        notice={item.notice}
                    />
                </div>
            ))}
        </div>
    )
}
