import './RoutineGrid.css'
import { Link } from 'react-router-dom'
import { FaArrowLeft } from 'react-icons/fa'
import { routines } from '../../data/routines'

/** One card per routine ("פק"ל"), linking to its page */
export default function RoutineGrid() {
    return (
        <ul className="RoutineGrid">
            {routines.map(r => (
                <li key={r.to}>
                    <Link to={r.to} className="routine-card">
                        <span className="routine-card__name">{r.name}</span>
                        <span className="routine-card__desc">{r.description}</span>
                        <span className="routine-card__foot">
                            <span>{r.count} משפטים</span>
                            <FaArrowLeft aria-hidden="true" />
                        </span>
                    </Link>
                </li>
            ))}
        </ul>
    )
}
