
import './Fragrancedetailcard.css'

function FragranceDetailCard({ fragrance, onShopCandles }) {
    const { name, description, icon, accent, family, mood, notes, bestFor, image } = fragrance

    return (
        <article className="fragrance-detail-card">
            <div className="fragrance-detail-card__media" >
                <img src={image} alt={name} className="fragrance-detail-card__img" />
            </div>

            <div className="fragrance-detail-card__body">
                <div className="fragrance-detail-card__heading">
                    <h2 className="fragrance-detail-card__name">{name}</h2>
                    <span className="fragrance-detail-card__mood">{mood}</span>
                </div>
                <p className="fragrance-detail-card__family">{family}</p>
                <p className="fragrance-detail-card__description">{description}</p>

                {notes && (
                    <div className="fragrance-detail-card__notes">
                        <div className="fragrance-detail-card__note">
                            <span className="fragrance-detail-card__note-label">Top</span>
                            <span className="fragrance-detail-card__note-value">{notes.top}</span>
                        </div>
                        <div className="fragrance-detail-card__note">
                            <span className="fragrance-detail-card__note-label">Heart</span>
                            <span className="fragrance-detail-card__note-value">{notes.heart}</span>
                        </div>
                        <div className="fragrance-detail-card__note">
                            <span className="fragrance-detail-card__note-label">Base</span>
                            <span className="fragrance-detail-card__note-value">{notes.base}</span>
                        </div>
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

                {/* <button type="button" className="fragrance-detail-card__cta" onClick={onShopCandles}>
                    Shop {name} Candles
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6 4l6 8-6 8" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M13 4l6 8-6 8" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button> */}
            </div>
        </article>
    )
}

export default FragranceDetailCard