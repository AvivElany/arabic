import './Sentence.css'

interface ISentenceProps {
  hebrew: string
  taatik: string
  arabic: string
  english?: string
  notice?: string
}

export default function Sentence(props: ISentenceProps) {
  return (
    <div className='sentence-card'>
      <p className="sentence hebrew">{props.hebrew}</p>
      <p className="sentence taatik">{props.taatik}</p>
      {props.arabic && <p className="sentence arabic" lang="ar" dir="rtl">{props.arabic}</p>}
      {props.english && <p className="sentence english" lang="en" dir="ltr">{props.english}</p>}
      {props.notice && <p className="sentence notice">{props.notice}</p>}
    </div>
  )
}
