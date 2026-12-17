import { FaSearch, FaTimes } from 'react-icons/fa'
import './SearchFilter.css'

interface ISearchFilterProps {
    value: string;
    onSearch: (searchTerm: string) => void;
    placeholder?: string;
    label?: string;
}

export default function SearchFilter({ value, onSearch, placeholder = "חפש מילה...", label = "חיפוש" }: ISearchFilterProps) {
    return (
        <div className="SearchFilter" role="search">
            <div className="SearchFilter__container">
                <FaSearch className="SearchFilter__icon" aria-hidden="true" />
                <input
                    type="search"
                    aria-label={label}
                    value={value}
                    onChange={e => onSearch(e.target.value)}
                    placeholder={placeholder}
                    className="SearchFilter__input"
                    autoComplete="off"
                    enterKeyHint="search"
                />
                {value && (
                    <button
                        type="button"
                        onClick={() => onSearch('')}
                        className="SearchFilter__clear"
                        aria-label="ניקוי החיפוש"
                    >
                        <FaTimes aria-hidden="true" />
                    </button>
                )}
            </div>
        </div>
    )
}
