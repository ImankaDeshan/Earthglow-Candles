import '../../components/Datatable.css'

function LoadingSpinner({ label = 'Loading data…' }) {
    return (
        <div className="admin-loading">
            <div className="admin-loading__spinner"></div>
            {label && <span className="admin-loading__label">{label}</span>}
        </div>
    )
}

export default LoadingSpinner
