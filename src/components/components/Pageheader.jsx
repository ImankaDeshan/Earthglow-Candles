import { motion } from 'framer-motion'
import './Pageheader.css'

// Consistent page title + optional subtitle + optional right-side action
// (e.g. "Add Product" button) for every admin page.
function PageHeader({ title, subtitle, breadcrumb, action }) {
    return (
        <motion.div
            className="page-header"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
        >
            <div>
                {breadcrumb && <div className="page-header__breadcrumb">{breadcrumb}</div>}
                <h1 className="page-header__title">{title}</h1>
                {subtitle && <p className="page-header__subtitle">{subtitle}</p>}
            </div>
            {action && <div className="page-header__action">{action}</div>}
        </motion.div>
    )
}

export default PageHeader