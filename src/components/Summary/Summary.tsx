import './Summary.css'
import { FaInfoCircle } from 'react-icons/fa'

interface ISummaryProps {
    summary: string;
}

/** A short explanation box, e.g. "when do we use these sentences" */
export default function Summary(props: ISummaryProps) {

    return (
        <div className='Summary'>
            <FaInfoCircle className="summary-icon" aria-hidden="true" />
            <p className="summary-text">{props.summary}</p>
        </div>
    )
}
