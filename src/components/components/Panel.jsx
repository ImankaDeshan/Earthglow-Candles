import { motion } from 'framer-motion'
import './Panel.css'

// Consistent card container for Dashboard/Analytics widgets (charts,
// tables, ranked lists) — title + optional action slot + content area.
function Panel({ title, action, children, className = '' }) {
    return (
        <motion.section
            className={`panel ${className}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
        >
            {(title || action) && (
                <div className="panel__header">
                    {title && <h3 className="panel__title">{title}</h3>}
                    {action && <div className="panel__action">{action}</div>}
                </div>
            )}
            <div className="panel__body">{children}</div>
        </motion.section>
    )
}

export default Panel