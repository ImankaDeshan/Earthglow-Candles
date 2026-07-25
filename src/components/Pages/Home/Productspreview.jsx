import products from '../../data/Products.js'
import ProductCard from '../productcard.jsx'
import ScrollReveal from '../../elements/ScrollReveal.jsx'
import './Productspreview.css'

function ProductsPreview({ onViewAll }) {
    return (
        <section className="products-preview">
            <ScrollReveal className="products-preview__header" variant="fade-up">
                <div>
                    <p className="products-preview__eyebrow">Our Collection</p>
                    <h2 className="products-preview__title">Best-Loved Candles</h2>
                </div>
                <button type="button" className="products-preview__cta" onClick={onViewAll}>
                    View All Products
                    {/* <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6 4l6 8-6 8" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M13 4l6 8-6 8" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg> */}
                </button>
            </ScrollReveal>

            <div className="products-preview__grid">
                {products
                    .filter((product) => product.featured)
                    .map((product, index) => (
                        <ScrollReveal key={product.id} variant="fade-up" delay={`${index * 100}ms`}>
                            <ProductCard product={product} />
                        </ScrollReveal>
                    ))}
            </div>
        </section>
    )
}

export default ProductsPreview