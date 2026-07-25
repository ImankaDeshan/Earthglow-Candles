import { FiChevronsRight } from 'react-icons/fi'
import fragrances from '../../data/Fragrances.js'
import FragranceCard from './Fragrancecard.jsx'
import ScrollReveal from '../../elements/ScrollReveal.jsx'
import './Fragrancepreview.css'

function FragrancePreview({ onExploreMore }) {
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

            <div className="fragrance-preview__grid">
                {fragrances.map((fragrance, index) => (
                    <ScrollReveal key={fragrance.id} variant="fade-up" delay={`${index * 100}ms`}>
                        <FragranceCard fragrance={fragrance} />
                    </ScrollReveal>
                ))}
            </div>
        </section>
    )
}

export default FragrancePreview