import './Sentence.css'
import { useState } from 'react'
import { FaExclamationTriangle, FaExpand } from 'react-icons/fa'
import SpeakButton from '../SpeakButton/SpeakButton'
import ShowCard from '../ShowCard/ShowCard'

interface ISentenceProps {
  hebrew: string
  taatik: string
  arabic: string
  english?: string
  notice?: string
  answer?: string
}

/*
 * The "field card": what it means (Hebrew) and how it looks (Arabic) on top,
 * what to say out loud (the Hebrew transliteration) in the largest type,
 * English and any safety notice underneath.
 */
export default function Sentence(props: ISentenceProps) {
  const [showing, setShowing] = useState(false)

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
      {props.answer && (
        <p className="sentence-card__answer"><span className="sentence-card__label">עונים:</span> {props.answer}</p>
      )}
      {props.english && <p className="sentence-card__english" lang="en" dir="ltr">{props.english}</p>}
      {props.arabic && (
        <div className="sentence-card__actions">
          <button type="button" className="sentence-card__show" onClick={() => setShowing(true)}>
            <FaExpand aria-hidden="true" />
            <span>הראה לו</span>
            <span className="sr-only">: {props.hebrew}</span>
          </button>
          <SpeakButton text={props.arabic} label={props.hebrew} />
        </div>
      )}
      {props.notice && (
        <p className="sentence-card__notice">
          <FaExclamationTriangle aria-hidden="true" className="sentence-card__notice-icon" />
          <span><strong>שימו לב: </strong>{props.notice}</span>
        </p>
      )}
      {showing && (
        <ShowCard hebrew={props.hebrew} taatik={props.taatik} arabic={props.arabic} onClose={() => setShowing(false)} />
      )}
    </article>
  )
}
