import './ConfirmModal.css'

function ConfirmModal({ isOpen, title, message, confirmLabel = 'Confirm', onConfirm, onCancel }) {
  if (!isOpen) return null

  return (
    <div className="admin-modal-overlay" onClick={onCancel}>
      <div className="admin-confirm-modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <h3>{title}</h3>
        {message && <p>{message}</p>}
        <div className="admin-confirm-modal__footer">
          <button type="button" className="admin-btn admin-btn--outline" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="admin-btn admin-btn--danger" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmModal
