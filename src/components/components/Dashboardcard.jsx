import { motion } from 'framer-motion'
import './Dashboardcard.css'

// Summary stat card used across the Dashboard grid (Total Products,
// Revenue, Pending Orders, etc). `tone` tints the icon chip and the trend
// text so different metric types stay visually distinct without needing a
// separate component per card.
function DashboardCard({ icon: Icon, label, value, trend, tone = 'accent', index = 0 }) {
    return (
        <motion.div
            className="dashboard-card"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: index * 0.04 }}
            whileHover={{ y: -3 }}
        >
            <div className={`dashboard-card__icon dashboard-card__icon--${tone}`}>
                <Icon size={18} />
            </div>
            <div className="dashboard-card__body">
                <span className="dashboard-card__label">{label}</span>
                <span className="dashboard-card__value">{value}</span>
                {trend && (
                    <span className={`dashboard-card__trend dashboard-card__trend--${trend.direction}`}>
                        {trend.direction === 'up' ? '▲' : trend.direction === 'down' ? '▼' : '•'} {trend.text}
                    </span>
                )}
            </div>
        </motion.div>
    )
}

export default DashboardCard