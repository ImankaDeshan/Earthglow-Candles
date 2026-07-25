import { useState, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { FiX, FiSearch, FiUser } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import logo from '../../assets/The logo.png'
import './Navbar.css'

const LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Products', path: '/products' },
  { label: 'Our Fragrance', path: '/fragrances' },
  { label: 'Contact Us', path: '/contact' },
  { label: 'About Us', path: '/about' },
  { label: 'FAQ', path: '/faq' },
]

function Navbar({ onOpenAuth }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchExpanded, setSearchExpanded] = useState(false)
  const searchInputRef = useRef(null)

  const toggleSearch = () => {
    if (!searchExpanded) {
      setSearchExpanded(true)
      setTimeout(() => {
        searchInputRef.current?.focus()
      }, 100)
    } else {
      if (searchInputRef.current && searchInputRef.current.value.trim() === '') {
        setSearchExpanded(false)
      } else {
        console.log('Search query:', searchInputRef.current.value)
      }
    }
  }

  const handleSearchBlur = () => {
    if (searchInputRef.current && searchInputRef.current.value.trim() === '') {
      setSearchExpanded(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      if (searchInputRef.current && searchInputRef.current.value.trim() === '') {
        setSearchExpanded(false)
      }
    } else if (e.key === 'Escape') {
      setSearchExpanded(false)
    }
  }

  return (
    <>
      <header className="navbar">
        <div className="navbar__left">
          {/* Hamburger menu button for responsive/mobile view */}
          <button
            type="button"
            className={`navbar__menu-btn ${menuOpen ? 'navbar__menu-btn--open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          {/* Desktop links */}
          <nav className="navbar__links" aria-label="Primary">
            {LINKS.map((link) => (
              <NavLink
                key={link.label}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="navbar__logo">
          <img src={logo} alt="EarthGlow" className="navbar__logo-img" />
        </div>

        <div className="navbar__actions">
          <div className={`navbar__search ${searchExpanded ? 'navbar__search--expanded' : ''}`}>
            {searchExpanded && (
              <button
                type="button"
                className="navbar__search-close-btn"
                onClick={(e) => {
                  e.stopPropagation()
                  setSearchExpanded(false)
                }}
                aria-label="Close search"
              >
                <FiX size={14} />
              </button>
            )}
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search..."
              aria-label="Search"
              className="navbar__search-input"
              onBlur={handleSearchBlur}
              onKeyDown={handleKeyDown}
            />
            <button
              type="button"
              className="navbar__search-btn"
              aria-label="Search"
              onClick={toggleSearch}
            >
              <FiSearch size={16} className="navbar__search-icon" />
            </button>
          </div>

          <button
            type="button"
            className="navbar__login"
            onClick={onOpenAuth}
          >
            <FiUser size={15} className="navbar__login-icon" />
            <span>Login</span>
          </button>

          <a
            className="navbar__whatsapp"
            href="https://wa.me/94743404123"
            target="_blank"
            rel="noreferrer"
          >
            <FaWhatsapp size={16} className="navbar__whatsapp-icon" />
            <span>WhatsApp</span>
          </a>
        </div>
      </header>

      {/* Drawer Overlay for Mobile */}
      <div
        className={`navbar__overlay ${menuOpen ? 'navbar__overlay--open' : ''}`}
        onClick={() => setMenuOpen(false)}
      ></div>

      {/* Drawer Menu for Mobile */}
      <div className={`navbar__drawer ${menuOpen ? 'navbar__drawer--open' : ''}`}>
        <nav className="navbar__drawer-links" aria-label="Mobile Navigation">
          {LINKS.map((link) => (
            <NavLink
              key={link.label}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) => `navbar__drawer-link ${isActive ? 'navbar__drawer-link--active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <button
            type="button"
            className="navbar__drawer-link"
            onClick={() => {
              setMenuOpen(false)
              onOpenAuth()
            }}
          >
            Login / Register
          </button>
        </nav>
      </div>
    </>
  )
}

export default Navbar