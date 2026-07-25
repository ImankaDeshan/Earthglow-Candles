import { useNavigate } from 'react-router-dom'
import { FiChevronsLeft, FiMapPin, FiMail, FiPhone, FiChevronsRight } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import siteInfo from '../data/Siteinfo.js'
import './Contactpage.css'

function ContactPage({ onBack }) {
    const navigate = useNavigate()
    const { companyName, email, whatsappDisplay, whatsappLink, MobileNo, address, mapEmbedUrl, mapLink } = siteInfo

    const handleBackClick = onBack || (() => navigate('/'))

    const handleSubmit = (event) => {
        event.preventDefault()
    }

    return (
        <section className="contact-page">
            <div className="contact-page__banner">
                <button type="button" className="contact-page__back" onClick={handleBackClick}>
                    <FiChevronsLeft size={14} />
                    Back to Home
                </button>
                <p className="contact-page__eyebrow">Get in Touch</p>
                <h1 className="contact-page__title">Contact {companyName}</h1>
                <p className="contact-page__subtitle">
                    Questions about an order, a custom gift, or a wholesale inquiry?
                    Reach out below — we usually reply within a day.
                </p>
            </div>

            <div className="contact-page__grid">
                <div className="contact-page__info">
                    <div className="contact-page__info-card">
                        <FiMapPin size={18} className="contact-page__icon" />
                        <div>
                            <h3>Visit Us</h3>
                            <p>{address}</p>
                        </div>
                    </div>

                    <div className="contact-page__info-card">
                        <FiMail size={18} className="contact-page__icon" />
                        <div>
                            <h3>Email Us</h3>
                            <a href={`mailto:${email}`}>{email}</a>
                        </div>
                    </div>

                    <div className="contact-page__info-card">
                        <FaWhatsapp size={18} className="contact-page__icon" />
                        <div>
                            <h3>WhatsApp</h3>
                            <a href={whatsappLink} target="_blank" rel="noreferrer">{whatsappDisplay}</a>
                        </div>
                    </div>

                    <div className="contact-page__info-card">
                        <FiPhone size={18} className="contact-page__icon" />
                        <div>
                            <h3>Call us</h3>
                            <p>{MobileNo}</p>
                        </div>
                    </div>

                    <a href={mapLink} target="_blank" rel="noreferrer" className="contact-page__map">
                        <iframe
                            title={`${companyName} location`}
                            src={mapEmbedUrl}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </a>
                </div>

                <form className="contact-page__form" onSubmit={handleSubmit}>
                    <h2 className="contact-page__form-title">Send a Message</h2>

                    <label className="contact-page__field">
                        <span>Name</span>
                        <input type="text" name="name" placeholder="Your name" required />
                    </label>

                    <label className="contact-page__field">
                        <span>Email</span>
                        <input type="email" name="email" placeholder="you@example.com" required />
                    </label>

                    <label className="contact-page__field">
                        <span>Message</span>
                        <textarea name="message" rows="5" placeholder="How can we help?" required />
                    </label>

                    <button type="submit" className="contact-page__submit">
                        Send Message
                        <FiChevronsRight size={13} />
                    </button>
                </form>
            </div>
        </section>
    )
}

export default ContactPage