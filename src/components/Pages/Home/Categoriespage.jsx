import { FiChevronsRight, FiArrowUpRight, FiGift } from 'react-icons/fi'
import './Categories.css'
import ScrollReveal from '../../elements/ScrollReveal.jsx'
import Claypot from '../../../assets/Candles/Clay Pot Candle.png'
import Jarcandle from '../../../assets/Candles/Jar Candle.png'
import MoldCandle from '../../../assets/Candles/Mold Candles.jpg'
import GiftCandles from '../../../assets/Candles/Gifts.jpg'

function CategoriesPage({ onBack, onExploreProducts }) {
    return (
        <section className="categories-page" id="categories">



            {/* soft blurred color blobs behind the glass cards */}
            <div className="categories-page__blob categories-page__blob--amber" />
            <div className="categories-page__blob categories-page__blob--sage" />
            <div className="categories-page__blob categories-page__blob--terracotta" />

            <ScrollReveal className="categories-page__banner">
                <p className="categories-page__eyebrow">Shop by Category</p>
                <h2 className="categories-page__title">Find Your Perfect Candle</h2>
                <p className="categories-page__subtitle">
                    From rustic pot candles to sculpted mold designs, every Earthglow
                    category is handcrafted in small batches — browse by style to find
                    the one that fits your space.
                </p>
            </ScrollReveal>

            <div className="categories-page__grid">
                {/* Natural Pot Candles — large feature card */}
                <ScrollReveal as="article" className="glass-card categories-page__card categories-page__card--pot" variant="fade-up" delay="0ms">
                    <div className="categories-page__card-glow" />
                    <div className='image'>
                        <img src={Claypot} alt="" className="categories-page__pot-svg" />
                    </div>
                    <div className="categories-page__card-body">
                        <span className="categories-page__badge">Handmade</span>
                        <h2 className="categories-page__card-title">Natural Pot Candles</h2>
                        <p className="categories-page__card-text">
                            Our Natural Pot Collection celebrates the charm
                            of authentic materials. From rustic clay pots and
                            handcrafted coconut shells to refined porcelain vessels,
                            every candle is made to offer a unique and eco-conscious experience.
                            Designed to illuminate your space with warmth and elegance,
                            each piece is crafted to be cherished long after the flame has gone out.
                        </p>
                        <button type="button" className="categories-page__card-cta" onClick={onExploreProducts}>
                            Explore
                            <FiChevronsRight size={13} />
                        </button>
                    </div>
                </ScrollReveal>

                {/* Jar Candles — compact chip-style card */}
                <ScrollReveal as="article" className="glass-card categories-page__card categories-page__card--jar" variant="fade-up" delay="150ms">
                    <button type="button" className="categories-page__arrow-btn" onClick={onExploreProducts} aria-label="Explore Jar Candles">
                        <FiArrowUpRight size={14} />
                    </button>

                    <div className='jar-content'>
                        <div className="categories-page__jar-icon">
                            <img src={Jarcandle} alt="" className='jar-image' />
                        </div>
                        <div>
                            <h3 className="categories-page__card-title categories-page__card-title--sm">Jar Candles</h3>
                            <p className="categories-page__card-text categories-page__card-text--sm">
                                Crafted with care and premium wax, our glass jar candles offer a
                                clean burn with beautiful fragrances, making every moment feel special.
                            </p>
                        </div>
                    </div>
                </ScrollReveal>

                {/* Mold Candles — image-forward dark overlay card */}
                <ScrollReveal as="article" className="glass-card categories-page__card categories-page__card--mold" variant="fade-up" delay="250ms">
                    <button type="button" className="categories-page__arrow-btn categories-page__arrow-btn--light" onClick={onExploreProducts} aria-label="Explore Mold Candles">
                        <FiArrowUpRight size={14} />
                    </button>

                    <img src={MoldCandle} alt="" className="mold-candle" />

                    <div className="categories-page__card-body categories-page__card-body--overlay">
                        <h3 className="categories-page__card-title categories-page__card-title--light">Mold Candles</h3>
                        <p className="categories-page__card-text categories-page__card-text--light">Sculpted, geometric shapes</p>
                    </div>
                </ScrollReveal>

                {/* Birthday Gifts — wide banner card */}
                <ScrollReveal as="article" className="glass-card categories-page__card categories-page__card--gift" variant="fade-up" delay="100ms">
                    <div className="categories-page__gift-icon">
                        <FiGift size={28} color="var(--accent-amber)" />
                    </div>

                    <img src={GiftCandles} alt="" className='gift-image' />

                    <div className="categories-page__gift-text">
                        <span className="categories-page__badge categories-page__badge--dark">Just for you</span>
                        <h3 className="categories-page__card-title categories-page__card-title--sm">Birthday Gifts</h3>
                        <p className="categories-page__card-text categories-page__card-text--sm">
                            Celebrate every moment with our handcrafted candle bouquets and custom gift boxes, beautifully
                            designed to create lasting memories for your loved ones.
                        </p>
                    </div>
                    <button type="button" className="categories-page__card-cta categories-page__card-cta--outline" onClick={onExploreProducts}>
                        Explore Gifts
                        <FiChevronsRight size={13} />
                    </button>
                </ScrollReveal>
            </div>
        </section>
    )
}

export default CategoriesPage