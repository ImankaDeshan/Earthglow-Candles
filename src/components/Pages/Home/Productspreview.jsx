import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProductCard from '../productcard.jsx'
import ScrollReveal from '../../elements/ScrollReveal.jsx'
import { getProducts } from '../../../services/productService.js'
import './Productspreview.css'

function ProductsPreview({ onViewAll }) {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        async function fetchProducts() {
            setLoading(true)
            try {
                const data = await getProducts()
                setProducts(data)
            } catch (error) {
                console.error("Firebase Error:", error)
            } finally {
                setLoading(false)
            }
        }
        fetchProducts()
    }, [])

    const handleSelect = (product) => {
        navigate('/products', { state: { selectedProduct: product } })
    }

    const featuredProducts = products.filter((product) => product.featured)

    return (
        <section className="products-preview">
            <ScrollReveal className="products-preview__header" variant="fade-up">
                <div>
                    <p className="products-preview__eyebrow">Our Collection</p>
                    <h2 className="products-preview__title">Best-Loved Candles</h2>
                </div>
                <button type="button" className="products-preview__cta" onClick={onViewAll}>
                    View All Products
                </button>
            </ScrollReveal>

            {loading ? (
                <div className="products-preview__loader" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '200px', gap: '16px' }}>
                    <div className="products-preview__spinner" style={{ width: '40px', height: '40px', border: '3px solid var(--bg-plaster-speck, #e6e0d5)', borderTopColor: 'var(--accent-amber, #e0902f)', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                    <span style={{ fontFamily: 'var(--font-body)', color: 'var(--ink-soft)' }}>Loading our collection...</span>
                </div>
            ) : featuredProducts.length === 0 ? (
                <div className="products-preview__empty" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '200px', gap: '8px' }}>
                    <p style={{ fontFamily: 'var(--font-body)', color: 'var(--ink-soft)' }}>No featured candles found.</p>
                </div>
            ) : (
                <div className="products-preview__grid">
                    {featuredProducts.map((product, index) => (
                        <ScrollReveal key={product.id} variant="fade-up" delay={`${index * 100}ms`}>
                            <ProductCard product={product} onSelect={handleSelect} />
                        </ScrollReveal>
                    ))}
                </div>
            )}
        </section>
    )
}

export default ProductsPreview