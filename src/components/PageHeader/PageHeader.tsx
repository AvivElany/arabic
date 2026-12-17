import './PageHeader.css'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface IPageHeaderProps {
    title: string;
    /** number of sentences on the page, shown next to the breadcrumb */
    count?: number;
    /** short explanation of when this routine is used */
    children?: ReactNode;
}

/** Header band for the routine ("פק"ל") pages */
export default function PageHeader({ title, count, children }: IPageHeaderProps) {
    return (
        <header className="page-header">
            <p className="page-header__eyebrow">
                <Link to="/routines">כל הפק"לים</Link>
                {count !== undefined && <span> · {count} משפטים</span>}
            </p>
            <h1 className="page-header__title">{title}</h1>
            {children && <div className="page-header__summary">{children}</div>}
        </header>
    )
}
