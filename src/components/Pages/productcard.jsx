
import { FaWhatsapp } from 'react-icons/fa'
import siteInfo from '../data/Siteinfo.js'
import './productcards.css'

function ProductCard({ product, onSelect }) {
    const { name, shortdescription, shortDescription, note, tag, image, itemCode } = product

    const handleViewMore = (event) => {
        event.stopPropagation()
        onSelect?.(product)
    }

    const handleWhatsAppInquiry = (event) => {
        event.stopPropagation()
        const message = `Hi EarthGlow, I'm inquiring about the product "${name}"${itemCode ? ` (Item Code: ${itemCode})` : ''}. I'd like to get more information about it.`
        const url = `${siteInfo.whatsappLink}?text=${encodeURIComponent(message)}`
        window.open(url, '_blank')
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
                    <button type="button" className="product-card__btn" onClick={handleViewMore}>
                        View More
                    </button>
                    <button type="button" className="product-card__whatsapp-btn" onClick={handleWhatsAppInquiry}>
                        <FaWhatsapp size={14} />
                        Inquire
                    </button>
                </div>
            </div>
        </article>
    )
}

export default ProductCard