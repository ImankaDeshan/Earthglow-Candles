
import './Fragrancecard.css'

function FragranceCard({ fragrance }) {
    const { name, description, icon, accent, image } = fragrance

    return (
        <article className="fragrance-card">
            <div className="fragrance-card__media" >
                <img src={image} alt={name} className="fragrance-card__img" />
            </div>
            <div className="fragrance-card__body">
                <h3 className="fragrance-card__name">{name}</h3>
                <p className="fragrance-card__description">{description}</p>
            </div>
        </article>
    )
}

export default FragranceCard