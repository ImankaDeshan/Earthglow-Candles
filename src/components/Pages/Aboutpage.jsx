import { useNavigate } from 'react-router-dom'
import { FiAward, FiHeart, FiShield, FiTarget, FiChevronsLeft } from 'react-icons/fi'
import './Aboutpage.css'

function AboutPage() {
    const navigate = useNavigate()

    return (
        <section className="about-page">
            <div className="about-page__banner">
                <button type="button" className="about-page__back" onClick={() => navigate('/')}>
                    <FiChevronsLeft size={16} />
                    Back to Home
                </button>
                <p className="about-page__eyebrow">Our Story</p>
                <h1 className="about-page__title">About Earthglow</h1>
                <p className="about-page__subtitle">
                    Crafting premium, clean-burning scented candles inspired by moments of warmth, serenity, and timeless luxury.
                </p>
            </div>

            <div className="about-page__grid">
                <div className="about-page__story">
                    <h2>Hand-Poured with Intention</h2>
                    <p>
                        Earthglow Candles was born out of a desire to create clean, high-quality, and aesthetically beautiful sensory experiences for every home. Each candle is hand-poured in small batches, ensuring exceptional attention to detail from the first drop of wax to the final label application.
                    </p>
                    <p>
                        We believe that a candle is more than just light; it is a ritual. It is the quiet moments of reflection in the morning, the welcoming ambiance when entering a room, and the warm scent that invites relaxation at the end of a long day.
                    </p>
                    <p>
                        By combining natural waxes, premium phthalate-free fragrance oils, and lead-free cotton wicks, we provide a clean, slow burn that fills your space with sophisticated scents without releasing soot or toxins.
                    </p>
                </div>

                <div className="about-page__values">
                    <div className="about-page__value-card">
                        <div className="about-page__value-icon-wrapper">
                            <FiShield size={22} className="about-page__value-icon" />
                        </div>
                        <div>
                            <h3>Premium Quality</h3>
                            <p>We source only the finest clean ingredients. From natural waxes to cotton wicks, we accept no compromises.</p>
                        </div>
                    </div>

                    <div className="about-page__value-card">
                        <div className="about-page__value-icon-wrapper">
                            <FiAward size={22} className="about-page__value-icon" />
                        </div>
                        <div>
                            <h3>Artisan Craftsmanship</h3>
                            <p>Every single candle is individually hand-poured, cured, and packaged in small batches by our dedicated artisans.</p>
                        </div>
                    </div>

                    <div className="about-page__value-card">
                        <div className="about-page__value-icon-wrapper">
                            <FiTarget size={22} className="about-page__value-icon" />
                        </div>
                        <div>
                            <h3>Eco-Conscious</h3>
                            <p>Our packaging is reusable or recyclable, and our waxes are plant-based and biodegradable to minimize waste.</p>
                        </div>
                    </div>

                    <div className="about-page__value-card">
                        <div className="about-page__value-icon-wrapper">
                            <FiHeart size={22} className="about-page__value-icon" />
                        </div>
                        <div>
                            <h3>Made with Love</h3>
                            <p>We pour a piece of our heart into every product, aiming to bring cozy comfort and joy to your living spaces.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AboutPage
