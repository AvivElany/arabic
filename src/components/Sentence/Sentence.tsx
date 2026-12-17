import './Sentence.css'
import { FaExclamationTriangle } from 'react-icons/fa'

interface ISentenceProps {
  hebrew: string
  taatik: string
  arabic: string
  english?: string
  notice?: string
}

/*
 * The "field card": what it means (Hebrew) and how it looks (Arabic) on top,
 * what to say out loud (the Hebrew transliteration) in the largest type,
 * English and any safety notice underneath.
 */
export default function Sentence(props: ISentenceProps) {
  return (
    <article className="sentence-card">
      <div className="sentence-card__top">
        <p className="sentence-card__hebrew">{props.hebrew}</p>
        {props.arabic && <p className="sentence-card__arabic" lang="ar" dir="rtl">{props.arabic}</p>}
      </div>
      <p className="sentence-card__say">
        <span className="sentence-card__label">אומרים:</span>
        <span className="sentence-card__taatik">{props.taatik}</span>
      </p>
      {props.english && <p className="sentence-card__english" lang="en" dir="ltr">{props.english}</p>}
      {props.notice && (
        <p className="sentence-card__notice">
          <FaExclamationTriangle aria-hidden="true" className="sentence-card__notice-icon" />
          <span><strong>שימו לב: </strong>{props.notice}</span>
        </p>
      )}
    </article>
  )
}
