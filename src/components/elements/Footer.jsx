import { Link, useNavigate } from 'react-router-dom'
import { FiMapPin, FiMail, FiChevronsRight } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import logo from '../../assets/The logo.png'
import siteInfo from '../data/Siteinfo.js'
import SocialIcon from './Socialicon.jsx'
import './Footer.css'

function Footer() {
    const navigate = useNavigate()
    const year = new Date().getFullYear()
    const { companyName, tagline, description, email, whatsappDisplay, whatsappLink, address, mapEmbedUrl, mapLink, socials } = siteInfo

    return (
        <footer className="site-footer">
            <div className="site-footer__top">
                <div className="site-footer__brand">
                    <img src={logo} alt={companyName} className="site-footer__logo" />
                    <p className="site-footer__tagline">{tagline}</p>
                    <p className="site-footer__description">{description}</p>

                    <div className="site-footer__socials">
                        {socials.map((social) => (
                            <a
                                key={social.name}
                                href={social.url}
                                target="_blank"
                                rel="noreferrer"
                                className="site-footer__social-btn"
                                aria-label={social.name}
                            >
                                <SocialIcon icon={social.icon} />
                            </a>
                        ))}
                    </div>
                </div>

                <div className="site-footer__col">
                    <h4 className="site-footer__heading">Quick Links</h4>
                    <ul className="site-footer__list">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/products">Products</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/faq">FAQ</Link></li>
                    </ul>
                </div>

                <div className="site-footer__col">
                    <h4 className="site-footer__heading">Contact</h4>
                    <ul className="site-footer__list site-footer__list--contact">
                        <li>
                            <FiMapPin size={15} style={{ flexShrink: 0, marginTop: '2px' }} />
                            <span>{address}</span>
                        </li>
                        <li>
                            <FiMail size={15} style={{ flexShrink: 0, marginTop: '2px' }} />
                            <a href={`mailto:${email}`}>{email}</a>
                        </li>
                        <li>
                            <FaWhatsapp size={15} style={{ flexShrink: 0, marginTop: '2px' }} />
                            <a href={whatsappLink} target="_blank" rel="noreferrer">{whatsappDisplay}</a>
                        </li>
                    </ul>

                    <button type="button" className="site-footer__contact-btn" onClick={() => navigate('/contact')}>
                        Contact Us
                        <FiChevronsRight size={13} />
                    </button>
                </div>

                <div className="site-footer__col site-footer__col--map">
                    <h4 className="site-footer__heading">Find Us</h4>
                    <a href={mapLink} target="_blank" rel="noreferrer" className="site-footer__map">
                        <iframe
                            title="EarthGlow location"
                            src={mapEmbedUrl}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </a>
                </div>
            </div>

            <div className="site-footer__bottom">
                <span>© {year} {companyName}. All rights reserved.</span>
                <div className="site-footer__bottom-links">
                    <Link to="/faq">Privacy Policy</Link>
                    <Link to="/faq">Terms of Service</Link>
                </div>
            </div>
        </footer>
    )
}

export default Footer