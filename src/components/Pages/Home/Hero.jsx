import { useNavigate } from 'react-router-dom'
import { FiChevronsRight } from 'react-icons/fi'
import './Hero.css'
import bgVideo from '../../../assets/Background3.mp4';

function Hero() {
  const navigate = useNavigate()

  return (
    <section className="hero">
      <video
        className="hero__bg-video"
        autoPlay
        loop
        muted
        playsInline
        poster=""
      >
        <source src={bgVideo} type="video/mp4" />

      </video>
      <div className="hero__overlay" />

      <div className="hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow">Light Up</p>
          <p className="hero__subhead">Your Every Single Moments with</p>
          <h1 className="hero__headline">
            PREMIUM SCENTED
            <br />
            CANDLES
          </h1>
          <p className="hero__description">
            Handcrafted with care and inspired by timeless elegance, Earthglow
            candles are designed to bring warmth, comfort, and sophistication
            to every space. Discover beautifully crafted candles that
            transform everyday moments into lasting memories.
          </p>
          <button type="button" className="hero__cta" onClick={() => navigate('/products')}>
            See Products
            <FiChevronsRight size={14} />
          </button>
        </div>


      </div>
    </section>
  )
}

export default Hero;