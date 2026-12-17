import '../Routine.css'
import PageHeader from '../../components/PageHeader/PageHeader'
import Board from '../../components/Board/Board'
import { fieldRoutines, type FieldRoutineId } from '../../data/fieldRoutines'

/** One page for each of the simple routines: a header and a board of sentences */
export default function FieldRoutine({ id }: { id: FieldRoutineId }) {
    const routine = fieldRoutines[id]

    return (
        <div className='routine-page'>
            <PageHeader title={routine.name} count={routine.sentences.length}>
                <p>{routine.summary}</p>
            </PageHeader>

            <Board data={routine.sentences} label={`משפטים: ${routine.name}`} />
        </div>
    )
}
