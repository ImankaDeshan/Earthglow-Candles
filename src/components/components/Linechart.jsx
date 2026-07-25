import { motion } from 'framer-motion'
import './Linechart.css'

// Lightweight SVG line/area chart (no charting library) for trend data —
// used for the Dashboard's "Sales Chart" and reusable later on Analytics
// (Sales Growth, Visitors). Draws an animated stroke + filled area under
// the line.
//
// data: [{ label, value }]
function LineChart({ data, height = 200, color = 'var(--admin-accent)' }) {
    const width = 100 // percentage-based viewBox, scales via the SVG's viewBox
    const max = Math.max(...data.map((d) => d.value), 1)
    const min = Math.min(...data.map((d) => d.value), 0)
    const range = max - min || 1

    const points = data.map((d, i) => {
        const x = (i / (data.length - 1 || 1)) * width
        const y = 100 - ((d.value - min) / range) * 100
        return { x, y, ...d }
    })

    const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
    const areaPath = `${linePath} L ${width} 100 L 0 100 Z`

    return (
        <div className="line-chart" style={{ height }}>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="line-chart__svg">
                <defs>
                    <linearGradient id="lineChartFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={color} stopOpacity="0.35" />
                        <stop offset="100%" stopColor={color} stopOpacity="0" />
                    </linearGradient>
                </defs>
                <motion.path
                    d={areaPath}
                    fill="url(#lineChartFill)"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                />
                <motion.path
                    d={linePath}
                    fill="none"
                    stroke={color}
                    strokeWidth="1.6"
                    vectorEffect="non-scaling-stroke"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.7, ease: 'easeInOut' }}
                />
            </svg>
            <div className="line-chart__labels">
                {data.map((d) => (
                    <span key={d.label}>{d.label}</span>
                ))}
            </div>
        </div>
    )
}

export default LineChart