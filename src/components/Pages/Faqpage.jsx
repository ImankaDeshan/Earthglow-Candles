import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiChevronDown, FiChevronUp, FiHelpCircle, FiChevronsLeft } from 'react-icons/fi'
import './Faqpage.css'

const FAQS = [
    {
        question: 'What type of wax do you use in your candles?',
        answer: 'We craft our candles using premium natural soy wax, coconut wax blends, and high-quality jelly or paraffin wax depending on the specific design. All our waxes are chosen for their clean-burning properties and excellent fragrance throw.'
    },
    {
        question: 'How can I prevent my candle from tunneling?',
        answer: 'To prevent tunneling, ensure that the first time you burn your candle, you let it burn long enough for the entire top layer of wax to melt completely to the edges. This establishes a "melt memory" and guarantees an even burn for the life of the candle.'
    },
    {
        question: 'Do you offer customized options or wholesale orders?',
        answer: 'Absolutely! We specialize in custom candle arrangements for events, wedding favors, corporate gifting, and birthday bouquets. Please use our Contact Us page or reach out directly via WhatsApp to discuss custom designs and wholesale pricing.'
    },
    {
        question: 'How long do Earthglow candles typically burn?',
        answer: 'Our burn times vary by container size: Small (150g) offers approximately 25-30 hours, Medium (250g) offers 45-50 hours, and Large (400g) burns for up to 75 hours. Always trim the wick to 1/4 inch before lighting to optimize burn time.'
    },
    {
        question: 'Are Earthglow candles safe for homes with pets?',
        answer: 'Yes, our candles are hand-poured using clean-burning waxes and phthalate-free fragrance oils, making them safe for general household environments. However, we always recommend burning candles in well-ventilated areas and keeping them out of reach of pets and children.'
    }
]

function FaqPage() {
    const navigate = useNavigate()
    const [openIndex, setOpenIndex] = useState(null)

    const toggleFaq = (index) => {
        setOpenIndex(openIndex === index ? null : index)
    }

    return (
        <section className="faq-page">
            <div className="faq-page__banner">
                <button type="button" className="faq-page__back" onClick={() => navigate('/')}>
                    <FiChevronsLeft size={16} />
                    Back to Home
                </button>
                <p className="faq-page__eyebrow">Got Questions?</p>
                <h1 className="faq-page__title">Frequently Asked Questions</h1>
                <p className="faq-page__subtitle">
                    Find answers to common questions about our ingredients, candle care, and customization options. Can't find what you're looking for? Reach out on our contact page.
                </p>
            </div>

            <div className="faq-page__content">
                <div className="faq-page__accordion">
                    {FAQS.map((faq, index) => {
                        const isOpen = openIndex === index
                        return (
                            <div
                                key={index}
                                className={`faq-page__item ${isOpen ? 'faq-page__item--open' : ''}`}
                            >
                                <button
                                    type="button"
                                    className="faq-page__question-btn"
                                    onClick={() => toggleFaq(index)}
                                    aria-expanded={isOpen}
                                >
                                    <span className="faq-page__question-title">
                                        <FiHelpCircle className="faq-page__question-icon" size={18} />
                                        {faq.question}
                                    </span>
                                    {isOpen ? (
                                        <FiChevronUp className="faq-page__chevron" size={18} />
                                    ) : (
                                        <FiChevronDown className="faq-page__chevron" size={18} />
                                    )}
                                </button>

                                <div className="faq-page__answer-container">
                                    <div className="faq-page__answer">
                                        <p>{faq.answer}</p>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default FaqPage
