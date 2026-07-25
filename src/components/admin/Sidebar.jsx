import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronDown, FiChevronsLeft, FiX } from 'react-icons/fi'
import menuConfig from '../Utility/Menuconfig.js'
import './Sidebar.css'

// Is any child of this group currently the active route? Used to
// auto-expand the right group on load/refresh.
function groupIsActive(item, pathname) {
    if (!item.children) return false
    return item.children.some((child) => pathname === child.path)
}

function Sidebar({ isCollapsed, onToggleCollapse, isMobileOpen, onCloseMobile }) {
    const { pathname } = useLocation()
    const [openGroups, setOpenGroups] = useState(() => {
        const initial = {}
        menuConfig.forEach((item) => {
            if (item.children) initial[item.key] = groupIsActive(item, pathname)
        })
        return initial
    })

    const toggleGroup = (key) => {
        setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }))
    }

    const sidebarContent = (
        <>
            <div className="admin-sidebar__brand">
                <span className="admin-sidebar__brand-mark">E</span>
                {!isCollapsed && (
                    <div className="admin-sidebar__brand-text">
                        <span className="admin-sidebar__brand-name">Earthglow</span>
                        <span className="admin-sidebar__brand-sub">Admin Panel</span>
                    </div>
                )}
                <button
                    type="button"
                    className="admin-sidebar__mobile-close"
                    onClick={onCloseMobile}
                    aria-label="Close menu"
                >
                    <FiX size={18} />
                </button>
            </div>

            <nav className="admin-sidebar__nav admin-scroll">
                {menuConfig.map((item) => {
                    const Icon = item.icon

                    if (item.children) {
                        const isOpen = !isCollapsed && !!openGroups[item.key]
                        const isActive = groupIsActive(item, pathname)
                        return (
                            <div key={item.key} className="admin-sidebar__group">
                                <button
                                    type="button"
                                    className={`admin-sidebar__item admin-sidebar__group-toggle ${isActive ? 'admin-sidebar__item--active' : ''}`}
                                    onClick={() => (isCollapsed ? null : toggleGroup(item.key))}
                                    title={isCollapsed ? item.label : undefined}
                                >
                                    <Icon size={18} className="admin-sidebar__icon" />
                                    {!isCollapsed && (
                                        <>
                                            <span className="admin-sidebar__label">{item.label}</span>
                                            <FiChevronDown
                                                size={14}
                                                className={`admin-sidebar__chevron ${isOpen ? 'admin-sidebar__chevron--open' : ''}`}
                                            />
                                        </>
                                    )}
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            className="admin-sidebar__submenu"
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.2, ease: 'easeInOut' }}
                                        >
                                            {item.children.map((child) => (
                                                <NavLink
                                                    key={child.key}
                                                    to={child.path}
                                                    onClick={onCloseMobile}
                                                    className={({ isActive: navActive }) =>
                                                        `admin-sidebar__subitem ${navActive ? 'admin-sidebar__subitem--active' : ''}`
                                                    }
                                                >
                                                    {child.label}
                                                </NavLink>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        )
                    }

                    return (
                        <NavLink
                            key={item.key}
                            to={item.path}
                            end={item.path === '/admin'}
                            onClick={onCloseMobile}
                            className={({ isActive }) =>
                                `admin-sidebar__item ${isActive ? 'admin-sidebar__item--active' : ''}`
                            }
                            title={isCollapsed ? item.label : undefined}
                        >
                            <Icon size={18} className="admin-sidebar__icon" />
                            {!isCollapsed && <span className="admin-sidebar__label">{item.label}</span>}
                        </NavLink>
                    )
                })}
            </nav>

            <button
                type="button"
                className="admin-sidebar__collapse-btn"
                onClick={onToggleCollapse}
                aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
                <FiChevronsLeft
                    size={16}
                    style={{ transform: isCollapsed ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }}
                />
                {!isCollapsed && <span>Collapse</span>}
            </button>
        </>
    )

    return (
        <>
            {/* Desktop / tablet sidebar */}
            <aside className={`admin-sidebar admin-sidebar--desktop ${isCollapsed ? 'admin-sidebar--collapsed' : ''}`}>
                {sidebarContent}
            </aside>

            {/* Mobile off-canvas drawer */}
            <AnimatePresence>
                {isMobileOpen && (
                    <>
                        <motion.div
                            className="admin-sidebar__overlay"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={onCloseMobile}
                        />
                        <motion.aside
                            className="admin-sidebar admin-sidebar--mobile"
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ duration: 0.25, ease: 'easeInOut' }}
                        >
                            {sidebarContent}
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>
        </>
    )
}

export default Sidebar