import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Sidebar from './Sidebar.jsx'
import Topbar from './Topbar.jsx'
import { useDisclosure } from '../hooks/useDisclosure.js'
import './Adminlayout.css'

function AdminLayout() {
    const { pathname } = useLocation()
    const [isCollapsed, setIsCollapsed] = useState(false)
    const mobileSidebar = useDisclosure(false)

    return (
        <div className="admin-layout">
            <Sidebar
                isCollapsed={isCollapsed}
                onToggleCollapse={() => setIsCollapsed((prev) => !prev)}
                isMobileOpen={mobileSidebar.isOpen}
                onCloseMobile={mobileSidebar.close}
            />

            <div className="admin-layout__main">
                <Topbar onOpenMobileSidebar={mobileSidebar.open} />

                <main className="admin-layout__content admin-scroll">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={pathname}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2, ease: 'easeInOut' }}
                        >
                            <Outlet />
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>
        </div>
    )
}

export default AdminLayout