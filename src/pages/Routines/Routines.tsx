import '../Routine.css'
import Title from '../../components/Title/Title'
import RoutineGrid from '../../components/RoutineGrid/RoutineGrid'
import Board from '../../components/Board/Board'
import { firstPhrases } from '../../data/routines'

/** All routines in one place (the "פק"לים" tab on phones) */
export default function Routines() {
    return (
        <div className="routine-page">
            <Title title='פק"לים' />
            <RoutineGrid />

            <section className="routine-section" aria-labelledby="first-ten">
                <h2 id="first-ten" className="routine-section__title">10 משפטים ראשונים</h2>
                <p className="routine-section__lead">מה שכדאי לדעת לפני המפגש הראשון, בכל שגרה.</p>
                <Board data={firstPhrases} label="10 משפטים ראשונים" />
            </section>
        </div>
    )
}
