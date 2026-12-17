import '../Routine.css'
import PageHeader from '../../components/PageHeader/PageHeader'
import Board from '../../components/Board/Board'
import { arrest } from '../../data/arrest'

export default function Arrest() {

    return (
        <div className='routine-page'>
            <PageHeader title="מעצר מבוקש" count={arrest.length}>
                <p>ככלל, נעדיף להתנהל מול אדם אחד – בעל הבית – שיפעיל וישלוט בבני הבית. הרבה יותר קל לתקשר עם אדם אחד מאשר עם קבוצה, ובחברה הערבית לבעל הבית יש סמכות שנשתמש בה לטובתנו. כך נוכל להתמקד במשימה ובאבטחה, ולא בוויכוח מיותר.</p>
            </PageHeader>

            <Board data={arrest} label="משפטים למעצר מבוקש" />
        </div>
    )
}
