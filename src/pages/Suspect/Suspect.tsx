import '../Routine.css'
import PageHeader from '../../components/PageHeader/PageHeader'
import Board from '../../components/Board/Board'
import { suspect } from '../../data/suspect'

export default function Suspect() {

    return (
        <div className='routine-page'>
            <PageHeader title="נוהל מעצר חשוד" count={suspect.length}>
                <p>לאחר ביצוע נוהל מעצר חשוד, אם החשוד עצר ומשתף פעולה – נשאף לזכות אותו מרחוק, ותמיד נעדיף דיבור בקול על פני תנועות ידיים.</p>
            </PageHeader>

            <Board data={suspect} label="משפטים לנוהל מעצר חשוד" />
        </div>
    )
}
