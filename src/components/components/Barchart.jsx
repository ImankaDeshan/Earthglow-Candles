import { motion } from 'framer-motion'
import './Barchart.css'

// Lightweight, dependency-free bar chart (plain SVG + Framer Motion) used
// for "Monthly Revenue Chart" on the Dashboard, and reusable later on the
// Analytics page for Revenue/Orders charts. No charting library needed —
// keeps the project on "React + CSS + Framer Motion only".
//
// data: [{ label, value }]
function BarChart({ data, height = 200, valueFormatter = (v) => v, color = 'var(--admin-accent)' }) {
    const max = Math.max(...data.map((d) => d.value), 1)

    return (
        <div className="bar-chart" style={{ height }}>
            {data.map((d, i) => {
                const barHeight = (d.value / max) * 100
                return (
                    <div key={d.label} className="bar-chart__col">
                        <span className="bar-chart__value">{valueFormatter(d.value)}</span>
                        <div className="bar-chart__track">
                            <motion.div
                                className="bar-chart__bar"
                                style={{ background: color }}
                                initial={{ height: 0 }}
                                animate={{ height: `${barHeight}%` }}
                                transition={{ duration: 0.5, delay: i * 0.04, ease: 'easeOut' }}
                            />
                        </div>
                        <span className="bar-chart__label">{d.label}</span>
                    </div>
                )
            })}
        </div>
    )
}

export default BarChart