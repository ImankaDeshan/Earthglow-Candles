import { useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiBell, FiChevronDown, FiLogOut, FiUser, FiSettings } from 'react-icons/fi'
import { useDisclosure } from '../hooks/useDisclosure.js'
import { useClickOutside } from '../hooks/useClickOutside.js'
import { getPageTitle } from '../utils/getPageTitle.js'
import { getBreadcrumb } from '../utils/getBreadcrumb.js'
import SearchBar from '../components/SearchBar.jsx'
import './Topbar.css'

// Placeholder notifications — wire up to a real notifications collection /
// service later. Kept local to this component since nothing else needs it
// yet.
const PLACEHOLDER_NOTIFICATIONS = [
    { id: 1, text: 'New order #EG-1042 was placed', time: '5 min ago', unread: true },
    { id: 2, text: 'Sandalwood candle stock is low (4 left)', time: '1 hr ago', unread: true },
    { id: 3, text: 'New customer inquiry from S. Perera', time: '3 hr ago', unread: false },
]

function Topbar({ onOpenMobileSidebar }) {
    const { pathname } = useLocation()
    const pageTitle = getPageTitle(pathname)
    const breadcrumb = getBreadcrumb(pathname)
    const [searchValue, setSearchValue] = useState('')

    const notifRef = useRef(null)
    const profileRef = useRef(null)
    const notifDisclosure = useDisclosure(false)
    const profileDisclosure = useDisclosure(false)

    useClickOutside(notifRef, notifDisclosure.close)
    useClickOutside(profileRef, profileDisclosure.close)

    const unreadCount = PLACEHOLDER_NOTIFICATIONS.filter((n) => n.unread).length

    const handleLogout = () => {
        // TODO: hook up Firebase Authentication signOut()
        profileDisclosure.close()
    }

    return (
        <header className="admin-topbar">
            <div className="admin-topbar__left">
                <button
                    type="button"
                    className="admin-topbar__menu-btn"
                    onClick={onOpenMobileSidebar}
                    aria-label="Open menu"
                >
                    <FiMenu size={20} />
                </button>
                <div className="admin-topbar__heading">
                    {breadcrumb.length > 1 && (
                        <nav className="admin-topbar__breadcrumb" aria-label="Breadcrumb">
                            {breadcrumb.map((crumb, i) => (
                                <span key={crumb.label}>
                                    {i > 0 && <span className="admin-topbar__breadcrumb-sep">/</span>}
                                    {crumb.label}
                                </span>
                            ))}
                        </nav>
                    )}
                    <h1 className="admin-topbar__title">{pageTitle}</h1>
                </div>
            </div>

            <div className="admin-topbar__right">
                <div className="admin-topbar__search-wrap">
                    <SearchBar
                        value={searchValue}
                        onChange={setSearchValue}
                        placeholder="Search products, orders, customers…"
                    />
                </div>

                <div className="admin-topbar__notif" ref={notifRef}>
                    <button
                        type="button"
                        className="admin-topbar__icon-btn"
                        onClick={notifDisclosure.toggle}
                        aria-label="Notifications"
                    >
                        <FiBell size={18} />
                        {unreadCount > 0 && <span className="admin-topbar__badge">{unreadCount}</span>}
                    </button>

                    <AnimatePresence>
                        {notifDisclosure.isOpen && (
                            <motion.div
                                className="admin-topbar__dropdown admin-topbar__dropdown--notif"
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.15 }}
                            >
                                <div className="admin-topbar__dropdown-header">
                                    <span>Notifications</span>
                                    <span className="admin-topbar__dropdown-count">{unreadCount} new</span>
                                </div>
                                <div className="admin-topbar__notif-list admin-scroll">
                                    {PLACEHOLDER_NOTIFICATIONS.map((n) => (
                                        <div key={n.id} className={`admin-topbar__notif-item ${n.unread ? 'admin-topbar__notif-item--unread' : ''}`}>
                                            <span className="admin-topbar__notif-dot" />
                                            <div>
                                                <p>{n.text}</p>
                                                <span>{n.time}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="admin-topbar__profile" ref={profileRef}>
                    <button
                        type="button"
                        className="admin-topbar__profile-btn"
                        onClick={profileDisclosure.toggle}
                    >
                        <span className="admin-topbar__avatar">A</span>
                        <span className="admin-topbar__profile-name">Admin</span>
                        <FiChevronDown size={14} />
                    </button>

                    <AnimatePresence>
                        {profileDisclosure.isOpen && (
                            <motion.div
                                className="admin-topbar__dropdown admin-topbar__dropdown--profile"
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.15 }}
                            >
                                <button type="button" className="admin-topbar__dropdown-link">
                                    <FiUser size={15} /> My Profile
                                </button>
                                <button type="button" className="admin-topbar__dropdown-link">
                                    <FiSettings size={15} /> Account Settings
                                </button>
                                <div className="admin-topbar__dropdown-divider" />
                                <button type="button" className="admin-topbar__dropdown-link admin-topbar__dropdown-link--danger" onClick={handleLogout}>
                                    <FiLogOut size={15} /> Logout
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </header>
    )
}

export default Topbar