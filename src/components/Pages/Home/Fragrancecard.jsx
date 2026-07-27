import { FiDroplet } from 'react-icons/fi'
import './Fragrancecard.css'

function FragranceCard({ fragrance }) {
    const { name, description, image, imageUrl } = fragrance
    const displayImage = imageUrl || image

    return (
        <article className="fragrance-card">
            <div className="fragrance-card__media">
                {displayImage ? (
                    <img src={displayImage} alt={name} className="fragrance-card__img" />
                ) : (
                    <div className="fragrance-card__media-placeholder">
                        <FiDroplet size={28} />
                    </div>
                )}
            </div>
            <div className="fragrance-card__body">
                <h3 className="fragrance-card__name">{name}</h3>
                <p className="fragrance-card__description">{description}</p>
            </div>
        </article>
    )
}

export default FragranceCard