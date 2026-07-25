import { motion } from 'framer-motion'
import './Datatable.css'

function LoadingSpinner({ label = 'Loading data…' }) {
    return (
        <div className="admin-loading">
            <div className="admin-loading__spinner"></div>
            {label && <span className="admin-loading__label">{label}</span>}
        </div>
    )
}

function EmptyState({ title, message }) {
    return (
        <div className="admin-empty">
            <h4 className="admin-empty__title">{title}</h4>
            {message && <p className="admin-empty__message">{message}</p>}
        </div>
    )
}


// Generic table used by the Dashboard's "Recent Orders" widget now, and by
// every full data-table page (Products, Orders, Members, Inquiries...)
// later. Callers pass:
//   columns: [{ key, label, align? }]
//   data:    array of row objects
//   renderCell(row, column): optional override to render a column's cell
//                            (badges, thumbnails, action buttons, etc) —
//                            falls back to row[column.key] as plain text.
//   getRowKey(row): optional row key resolver, defaults to row.id
function DataTable({
    columns,
    data,
    renderCell,
    getRowKey = (row) => row.id,
    isLoading = false,
    emptyTitle = 'No records found',
    emptyMessage,
}) {
    if (isLoading) {
        return (
            <div className="data-table-wrapper">
                <LoadingSpinner label="Loading data…" />
            </div>
        )
    }

    if (!data || data.length === 0) {
        return (
            <div className="data-table-wrapper">
                <EmptyState title={emptyTitle} message={emptyMessage} />
            </div>
        )
    }

    return (
        <div className="data-table-wrapper admin-scroll">
            <table className="data-table">
                <thead>
                    <tr>
                        {columns.map((col) => (
                            <th key={col.key} style={{ textAlign: col.align || 'left' }}>
                                {col.label}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, index) => (
                        <motion.tr
                            key={getRowKey(row)}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.18, delay: Math.min(index * 0.03, 0.3) }}
                        >
                            {columns.map((col) => (
                                <td key={col.key} style={{ textAlign: col.align || 'left' }}>
                                    {renderCell ? renderCell(row, col) ?? row[col.key] : row[col.key]}
                                </td>
                            ))}
                        </motion.tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default DataTable