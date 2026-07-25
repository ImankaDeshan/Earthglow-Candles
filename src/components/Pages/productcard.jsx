
import { formatLKR } from '../Utility/Formatcurrency.js'
import './productcards.css'

function ProductCard({ product, onSelect }) {
    const { name, shortdescription, shortDescription, note, price, tag, image } = product

    const handleViewMore = (event) => {
        event.stopPropagation()
        onSelect?.(product)
    }

    return (
        <article
            className="product-card"
            onClick={() => onSelect?.(product)}
            role={onSelect ? 'button' : undefined}
            tabIndex={onSelect ? 0 : undefined}
            onKeyDown={(event) => {
                if (onSelect && (event.key === 'Enter' || event.key === ' ')) {
                    event.preventDefault()
                    onSelect(product)
                }
            }}
        >
            <div className="product-card__media">
                {tag && <span className="product-card__tag">{tag}</span>}
                <img src={image} alt={name} className="product-card__image" />
            </div>

            <div className="product-card__body">
                <h3 className="product-card__name">{name}</h3>
                <p className="product-card__note">{shortdescription || shortDescription || note}</p>
                <div className="product-card__footer">
                    <span className="product-card__price">{formatLKR(price)}</span>
                    <button type="button" className="product-card__btn" onClick={handleViewMore}>
                        View More
                    </button>
                </div>
            </div>
        </article>
    )
}

export default ProductCard