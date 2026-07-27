import { useEffect, useState } from 'react'
import { FiChevronsRight } from 'react-icons/fi'
import { subscribeFragrances } from '../../../services/Fragranceservice.js'
import FragranceCard from './Fragrancecard.jsx'
import ScrollReveal from '../../elements/ScrollReveal.jsx'
import './Fragrancepreview.css'

function FragrancePreview({ onExploreMore }) {
    const [fragrances, setFragrances] = useState([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const unsubscribe = subscribeFragrances(
            (data) => {
                setFragrances(data.slice(0, 8))
                setIsLoading(false)
            },
            (error) => {
                console.error('Failed to load fragrances for preview:', error)
                setIsLoading(false)
            }
        )
        return unsubscribe
    }, [])

    return (
        <section className="fragrance-preview">
            <ScrollReveal className="fragrance-preview__header" variant="fade-up">
                <div>
                    <p className="fragrance-preview__eyebrow">Our Scents</p>
                    <h2 className="fragrance-preview__title">Explore Our Fragrances</h2>
                    <p className="fragrance-preview__subtitle">
                        Every Earthglow candle is hand-poured with a signature scent —
                        browse the notes below to find the one that suits your space.
                    </p>
                </div>
                <button type="button" className="fragrance-preview__cta" onClick={onExploreMore}>
                    Explore More
                    <FiChevronsRight size={14} />
                </button>
            </ScrollReveal>

            {isLoading ? (
                <div className="fragrance-preview__loading">
                    <div className="fragrance-preview__spinner"></div>
                    <p>Discovering signature scents...</p>
                </div>
            ) : fragrances.length === 0 ? (
                <div className="fragrance-preview__empty">
                    <p>No fragrances available at the moment. Please check back later!</p>
                </div>
            ) : (
                <div className="fragrance-preview__grid">
                    {fragrances.map((fragrance, index) => (
                        <ScrollReveal key={fragrance.id} variant="fade-up" delay={`${index * 100}ms`}>
                            <FragranceCard fragrance={fragrance} />
                        </ScrollReveal>
                    ))}
                </div>
            )}

            <div className="google-reviews">
                <script src="https://elfsightcdn.com/platform.js" async></script>
                <div className="elfsight-app-3124948a-1fcc-44d5-b623-9d8b5725beee" data-elfsight-app-lazy="true"></div>
            </div>
        </section>
    )
}

export default FragrancePreview
