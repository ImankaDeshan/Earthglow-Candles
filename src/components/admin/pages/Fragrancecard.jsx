import { FiEdit2, FiTrash2, FiStar, FiDroplet } from 'react-icons/fi'
import StatusBadge from '../../components/Statusbadge.jsx'
import './Fragrancecard.css'

// Card for the Fragrance Management grid — mirrors the Product Catalog
// card's visual language (image + badges, name + code, meta row, status +
// action buttons) but only shows the fields a fragrance actually has.
function FragranceCard({ fragrance, onEdit, onDelete }) {
  const { name, description, family, code, imageUrl, status, featured } = fragrance

  return (
    <article className="fragrance-card-admin">
      <div className="fragrance-card-admin__media">
        {imageUrl ? (
          <img src={imageUrl} alt={name} />
        ) : (
          <div className="fragrance-card-admin__media-placeholder">
            <FiDroplet size={26} />
          </div>
        )}
        <span className="fragrance-card-admin__family-tag">{family}</span>
        {featured && (
          <span className="fragrance-card-admin__featured-badge" title="Featured">
            <FiStar size={13} />
          </span>
        )}
      </div>

      <div className="fragrance-card-admin__body">
        <div className="fragrance-card-admin__title-row">
          <h3>{name}</h3>
          <span className="fragrance-card-admin__code">{code}</span>
        </div>

        <div className="fragrance-card-admin__meta">
          <FiDroplet size={13} />
          <span>{family}</span>
        </div>

        {description && <p className="fragrance-card-admin__description">{description}</p>}

        <div className="fragrance-card-admin__footer">
          <StatusBadge status={status} />
          <div className="fragrance-card-admin__actions">
            <button type="button" onClick={() => onEdit(fragrance)} aria-label="Edit fragrance">
              <FiEdit2 size={14} />
            </button>
            <button type="button" onClick={() => onDelete(fragrance)} aria-label="Delete fragrance">
              <FiTrash2 size={14} />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

export default FragranceCard