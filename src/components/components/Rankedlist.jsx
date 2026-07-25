import { motion } from 'framer-motion'
import './Rankedlist.css'

// Ranked list with an animated proportion bar — used for "Popular
// Products" and "Most Ordered Fragrances" on the Dashboard, and reusable
// later on Analytics ("Top Fragrances", "Popular Products").
//
// items: [{ id, label, sublabel?, value, image? }]
function RankedList({ items, valueFormatter = (v) => v }) {
    const max = Math.max(...items.map((item) => item.value), 1)

    return (
        <ol className="ranked-list">
            {items.map((item, index) => (
                <motion.li
                    key={item.id}
                    className="ranked-list__item"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: index * 0.05 }}
                >
                    <span className="ranked-list__rank">{index + 1}</span>

                    {item.image ? (
                        <img src={item.image} alt="" className="ranked-list__image" />
                    ) : (
                        <span className="ranked-list__image ranked-list__image--placeholder">{item.label.charAt(0)}</span>
                    )}

                    <div className="ranked-list__body">
                        <div className="ranked-list__top">
                            <span className="ranked-list__label">{item.label}</span>
                            <span className="ranked-list__value">{valueFormatter(item.value)}</span>
                        </div>
                        {item.sublabel && <span className="ranked-list__sublabel">{item.sublabel}</span>}
                        <div className="ranked-list__track">
                            <motion.div
                                className="ranked-list__bar"
                                initial={{ width: 0 }}
                                animate={{ width: `${(item.value / max) * 100}%` }}
                                transition={{ duration: 0.5, delay: index * 0.05, ease: 'easeOut' }}
                            />
                        </div>
                    </div>
                </motion.li>
            ))}
        </ol>
    )
}

export default RankedList