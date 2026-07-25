import { FiChevronsLeft } from 'react-icons/fi'
import fragrances from '../data/Fragrances.js'
import FragranceDetailCard from './Fragrancedetailcard.jsx'
import './Fragrancespage.css'

function FragrancesPage({ onBack, onShopCandles }) {
    return (
        <section className="fragrances-page">
            <div className="fragrances-page__banner">
                <button type="button" className="fragrances-page__back" onClick={onBack}>
                    <FiChevronsLeft size={14} />
                    Back to Home
                </button>
                <p className="fragrances-page__eyebrow">Our Scents</p>
                <h1 className="fragrances-page__title">Explore Our Fragrances</h1>
                <p className="fragrances-page__subtitle">
                    Every Earthglow candle is hand-poured with a signature scent, built
                    from top, heart, and base notes for a fragrance that unfolds slowly
                    through the burn. Browse the full collection below to find the mood
                    that fits your space.
                </p>
            </div>

            <div className="fragrances-page__grid">
                {fragrances.map((fragrance) => (
                    <FragranceDetailCard
                        key={fragrance.id}
                        fragrance={fragrance}
                        onShopCandles={onShopCandles}
                    />
                ))}
            </div>
        </section>
    )
}

export default FragrancesPage