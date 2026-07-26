
import { FiDroplet } from 'react-icons/fi'
import './Fragrancedetailcard.css'

function FragranceDetailCard({ fragrance, onShopCandles }) {
    const { name, description, family, mood, notes, bestFor, imageUrl, image, code, status } = fragrance
    const displayImage = imageUrl || image

    return (
        <article className="fragrance-detail-card">
            <div className="fragrance-detail-card__media">
                {displayImage ? (
                    <img src={displayImage} alt={name} className="fragrance-detail-card__img" />
                ) : (
                    <div className="fragrance-detail-card__media-placeholder">
                        <FiDroplet size={32} />
                    </div>
                )}
            </div>

            <div className="fragrance-detail-card__body">
                <div className="fragrance-detail-card__heading">
                    <div className="fragrance-detail-card__title-area">
                        <h2 className="fragrance-detail-card__name">{name}</h2>
                        {code && <span className="fragrance-detail-card__code">{code}</span>}
                    </div>

                </div>
                <p className="fragrance-detail-card__family">{family}</p>
                <p className="fragrance-detail-card__description">{description}</p>

                {notes && (notes.top || notes.heart || notes.base) && (
                    <div className="fragrance-detail-card__notes">
                        {notes.top && (
                            <div className="fragrance-detail-card__note">
                                <span className="fragrance-detail-card__note-label">Top</span>
                                <span className="fragrance-detail-card__note-value">{notes.top}</span>
                            </div>
                        )}
                        {notes.heart && (
                            <div className="fragrance-detail-card__note">
                                <span className="fragrance-detail-card__note-label">Heart</span>
                                <span className="fragrance-detail-card__note-value">{notes.heart}</span>
                            </div>
                        )}
                        {notes.base && (
                            <div className="fragrance-detail-card__note">
                                <span className="fragrance-detail-card__note-label">Base</span>
                                <span className="fragrance-detail-card__note-value">{notes.base}</span>
                            </div>
                        )}
                    </div>
                )}

                {bestFor && bestFor.length > 0 && (
                    <div className="fragrance-detail-card__tags">
                        {bestFor.map((tag) => (
                            <span key={tag} className="fragrance-detail-card__tag">
                                {tag}
                            </span>
                        ))}
                    </div>
                )}

                <div className="fragrance-detail-card__badges">
                    {status && (
                        <span className={`fragrance-detail-card__status fragrance-detail-card__status--${status === 'In Stock' ? 'in-stock' : 'out-of-stock'}`}>
                            {status}
                        </span>
                    )}
                    {mood && <span className="fragrance-detail-card__mood">{mood}</span>}
                </div>
            </div>


        </article>
    )
}

export default FragranceDetailCard
