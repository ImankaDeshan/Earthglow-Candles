import { FiSearch, FiX } from 'react-icons/fi'
import './SearchBar.css'

function SearchBar({ value, onChange, placeholder = 'Search...' }) {
    return (
        <div className="search-bar">
            <FiSearch size={16} className="search-bar__icon" />
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="search-bar__input"
            />
            {value && (
                <button
                    type="button"
                    className="search-bar__clear-btn"
                    onClick={() => onChange('')}
                    aria-label="Clear search"
                >
                    <FiX size={14} />
                </button>
            )}
        </div>
    )
}

export default SearchBar
