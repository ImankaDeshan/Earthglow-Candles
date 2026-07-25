import './Statusbadge.css'

// Renders a colored pill for any status string used across Orders,
// Inquiries, and Stock (Pending, Confirmed, Processing, Delivered,
// Cancelled, Completed, New, In Progress, Replied, Closed, Low Stock, Out
// of Stock...). Colors are driven by CSS classes keyed off a slugified
// version of the status text, falling back to a neutral tone for anything
// unrecognized so new statuses never render broken.
function slugify(text) {
    return text.toLowerCase().replace(/\s+/g, '-')
}

function StatusBadge({ status }) {
    const slug = slugify(status)
    return <span className={`status-badge status-badge--${slug}`}>{status}</span>
}

export default StatusBadge