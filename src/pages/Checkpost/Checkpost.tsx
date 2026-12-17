import '../Routine.css'
import PageHeader from '../../components/PageHeader/PageHeader'
import Board from '../../components/Board/Board'
import { checkpost, mashtuba } from '../../data/checkpost'

export default function Checkpost() {

    return (
        <div className='routine-page'>
            <PageHeader title="צ'קפוסט" count={checkpost.length + mashtuba.length}>
                <p>שיחון לביצוע תשאול ראשוני בחסם רגלי או רכבים, עם חשד בסיסי בלבד.</p>
            </PageHeader>

            <Board data={checkpost} label="משפטים לצ'קפוסט" />

            <section className="routine-section" aria-labelledby="mashtuba-title">
                <h2 id="mashtuba-title" className="routine-section__title">רכב חשוד כגנוב (משטובה)</h2>
                <p className="routine-section__lead">במקרה שמצאנו רכב שחשוד כגנוב – מה אומרים?</p>
                <Board data={mashtuba} label="משפטים לרכב חשוד" />
            </section>
        </div>
    )
}
