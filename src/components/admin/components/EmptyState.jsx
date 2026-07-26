import '../../components/Datatable.css'

function EmptyState({ title, message }) {
    return (
        <div className="admin-empty">
            <h4 className="admin-empty__title">{title}</h4>
            {message && <p className="admin-empty__message">{message}</p>}
        </div>
    )
}

export default EmptyState
