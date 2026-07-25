import { useEffect, useState } from 'react'
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import fragrances from '../data/Fragrances.js'
import siteInfo from '../data/Siteinfo.js'
import './Productdetailmodal.css'


const COLORS = [
    { name: 'Ivory', hex: '#f3ece2' },
    { name: 'Terracotta', hex: '#c96b2e' },
    { name: 'Amber', hex: '#e0902f' },
    { name: 'Forest Green', hex: '#3f5a44' },
    { name: 'Sage', hex: '#8a9a6f' },
    { name: 'Dusty Blue', hex: '#5c7f80' },
    { name: 'Lavender', hex: '#8b7fae' },
    { name: 'Rose', hex: '#b3465c' },
    { name: 'Charcoal', hex: '#2c2015' },
    { name: 'Sand', hex: '#c9a86e' },
]

const GLASS_SIZES = [
    { id: 'small', label: 'Small', hint: '150g' },
    { id: 'medium', label: 'Medium', hint: '250g' },
    { id: 'large', label: 'Large', hint: '400g' },
    { id: 'free size', label: 'Free Size', hint: 'One Size' },
]

const WAX_TYPES = ['Soy Wax', 'Paraffin Wax', 'Jelly Wax']

function ProductDetailModal({ product, onClose }) {
    const [fragrance, setFragrance] = useState('')
    const [color, setColor] = useState(COLORS[0].name)
    const [glassSize, setGlassSize] = useState('medium')
    const [waxType, setWaxType] = useState(WAX_TYPES[0])
    const [quantity, setQuantity] = useState(1)

    // Image Slider State
    const allImages = product ? [product.image, ...(product.images || [])].filter(Boolean) : []
    const [activeImageIndex, setActiveImageIndex] = useState(0)

    const handlePrevImage = (e) => {
        e.stopPropagation()
        setActiveImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length)
    }

    const handleNextImage = (e) => {
        e.stopPropagation()
        setActiveImageIndex((prev) => (prev + 1) % allImages.length)
    }

    // Filter glass sizes to only show sizes that are in the product's availableSizes array
    const availableSizes = product && product.availableSizes && product.availableSizes.length > 0
        ? GLASS_SIZES.filter((size) => product.availableSizes.includes(size.label))
        : GLASS_SIZES

    // Reset the form whenever a different product is opened
    useEffect(() => {
        if (!product) return
        setColor(COLORS[0].name)
        
        // Default glass size to first available or fallback to medium
        const defaultSize = product.availableSizes && product.availableSizes.length > 0
            ? product.availableSizes[0].toLowerCase()
            : 'medium'
        setGlassSize(defaultSize)

        setWaxType(WAX_TYPES[0])
        setQuantity(1)
        const matched = fragrances.find((f) => product.note?.includes(f.name))
        setFragrance(matched ? matched.name : fragrances[0]?.name ?? '')
        setActiveImageIndex(0)
    }, [product])

    // Close on Escape, lock background scroll while open.
    useEffect(() => {
        if (!product) return
        const handleKey = (event) => {
            if (event.key === 'Escape') onClose()
        }
        document.addEventListener('keydown', handleKey)
        const prevOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        return () => {
            document.removeEventListener('keydown', handleKey)
            document.body.style.overflow = prevOverflow
        }
    }, [product, onClose])

    const handleWhatsAppOrder = () => {
        const sizeLabel = GLASS_SIZES.find(s => s.id === glassSize)?.label || glassSize
        const message = `Hi EarthGlow, I'd like to inquire about/order this candle:
- Product: ${product.name}${product.itemCode ? ` (Code: ${product.itemCode})` : ''}
- Fragrance: ${fragrance}
- Color: ${color}
- Size: ${sizeLabel}
- Wax Type: ${waxType}
- Quantity: ${quantity}`
        
        const url = `${siteInfo.whatsappLink}?text=${encodeURIComponent(message)}`
        window.open(url, '_blank')
    }

    if (!product) return null

    const { name, description, itemCode, price, jar, tag, burningTime } = product

    return (
        <div className="product-modal-overlay" onClick={onClose}>
            <div
                className="product-modal"
                role="dialog"
                aria-modal="true"
                aria-label={name}
                onClick={(event) => event.stopPropagation()}
            >
                <button type="button" className="product-modal__close" onClick={onClose} aria-label="Close">
                    <FiX size={16} />
                </button>

                <div className="product-modal__media-container">
                    <div className="product-modal__media" style={{ backgroundColor: `${jar}22` }}>
                        {tag && <span className="product-modal__tag">{tag}</span>}
                        
                        {allImages.length > 1 && (
                            <button type="button" className="product-modal__arrow product-modal__arrow--left" onClick={handlePrevImage} aria-label="Previous image">
                                <FiChevronLeft size={20} />
                            </button>
                        )}
                        
                        <div className="product-modal__svg">
                            {allImages.length > 0 ? (
                                <img src={allImages[activeImageIndex]} alt={name} className="product-modal__img" />
                            ) : (
                                <div className="product-modal__placeholder">No Image Available</div>
                            )}
                        </div>
                        
                        {allImages.length > 1 && (
                            <button type="button" className="product-modal__arrow product-modal__arrow--right" onClick={handleNextImage} aria-label="Next image">
                                <FiChevronRight size={20} />
                            </button>
                        )}
                    </div>
                    
                    {allImages.length > 1 && (
                        <div className="product-modal__preview-bar">
                            {allImages.map((img, idx) => (
                                <button
                                    key={idx}
                                    type="button"
                                    className={`product-modal__thumbnail ${idx === activeImageIndex ? 'product-modal__thumbnail--active' : ''}`}
                                    onClick={() => setActiveImageIndex(idx)}
                                >
                                    <img src={img} alt={`Preview ${idx + 1}`} />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <div className="product-modal__body">
                    <h2 className="product-modal__name">{name}</h2>
                    <p className="product-modal__item-code">Item Code: {itemCode}</p>
                    {burningTime && (
                        <p className="product-modal__burning-time" style={{ fontSize: '13px', color: 'var(--ink-soft)', marginBottom: '14px', fontFamily: 'var(--font-body)', fontWeight: '500' }}>
                            Burning Time: {burningTime} h
                        </p>
                    )}
                    <p className="product-modal__description">{description}</p>

                    <div className="product-modal__field">
                        <label htmlFor="fragrance-select">Choose Fragrance</label>
                        <select
                            id="fragrance-select"
                            value={fragrance}
                            onChange={(event) => setFragrance(event.target.value)}
                        >
                            {fragrances.map((f) => (
                                <option key={f.id} value={f.name}>
                                    {f.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="product-modal__field">
                        <label>
                            Color
                            <span className="product-modal__field-value">{color}</span>
                        </label>
                        <div className="product-modal__colors">
                            {COLORS.map((c) => (
                                <button
                                    key={c.name}
                                    type="button"
                                    className={`product-modal__color-swatch ${color === c.name ? 'product-modal__color-swatch--active' : ''}`}
                                    style={{ backgroundColor: c.hex }}
                                    onClick={() => setColor(c.name)}
                                    aria-label={c.name}
                                    title={c.name}
                                />
                            ))}
                        </div>
                        <p className="product-modal__color-warning">
                            The colors can be little bit different than this colors because Our products is 100% hand poured Products
                        </p>
                    </div>

                    {availableSizes.length > 0 && (
                        <div className="product-modal__field">
                            <label>Glass Size</label>
                            <div className="product-modal__sizes">
                                {availableSizes.map((size) => (
                                    <button
                                        key={size.id}
                                        type="button"
                                        className={`product-modal__size-btn ${glassSize === size.id ? 'product-modal__size-btn--active' : ''}`}
                                        onClick={() => setGlassSize(size.id)}
                                    >
                                        <span className="product-modal__size-label">{size.label}</span>
                                        <span className="product-modal__size-hint">{size.hint}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="product-modal__field">
                        <label htmlFor="wax-select">Wax Type</label>
                        <select
                            id="wax-select"
                            value={waxType}
                            onChange={(event) => setWaxType(event.target.value)}
                        >
                            {WAX_TYPES.map((wt) => (
                                <option key={wt} value={wt}>
                                    {wt}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="product-modal__footer">
                        <div className="product-modal__qty">
                            <button
                                type="button"
                                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                aria-label="Decrease quantity"
                            >
                                −
                            </button>
                            <span>{quantity}</span>
                            <button
                                type="button"
                                onClick={() => setQuantity((q) => q + 1)}
                                aria-label="Increase quantity"
                            >
                                +
                            </button>
                        </div>
                        <button type="button" className="product-modal__add-btn product-modal__whatsapp-order-btn" onClick={handleWhatsAppOrder}>
                            <FaWhatsapp size={16} style={{ marginRight: '6px' }} />
                            Inquire via WhatsApp
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductDetailModal