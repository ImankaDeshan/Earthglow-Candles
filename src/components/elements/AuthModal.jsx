import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX } from 'react-icons/fi'
import './AuthModal.css'

function AuthModal({ isOpen, onClose }) {
    const [activeTab, setActiveTab] = useState('login')

    const handleLoginSubmit = (e) => {
        e.preventDefault()
        // TODO: Integrate Firebase Authentication signInWithEmailAndPassword
        console.log('Login form submitted')
    }

    const handleRegisterSubmit = (e) => {
        e.preventDefault()
        // TODO: Integrate Firebase Authentication createUserWithEmailAndPassword
        console.log('Register form submitted')
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="auth-modal-overlay">
                    {/* Backdrop */}
                    <motion.div
                        className="auth-modal-backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />

                    {/* Card Container */}
                    <motion.div
                        className="auth-modal-card"
                        initial={{ opacity: 0, scale: 0.95, y: 15 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 15 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <button
                            type="button"
                            className="auth-modal-close-btn"
                            onClick={onClose}
                            aria-label="Close form"
                        >
                            <FiX size={18} />
                        </button>

                        <div className="auth-modal-tabs">
                            <button
                                type="button"
                                className={`auth-modal-tab ${activeTab === 'login' ? 'auth-modal-tab--active' : ''}`}
                                onClick={() => setActiveTab('login')}
                            >
                                Sign In
                            </button>
                            <button
                                type="button"
                                className={`auth-modal-tab ${activeTab === 'register' ? 'auth-modal-tab--active' : ''}`}
                                onClick={() => setActiveTab('register')}
                            >
                                Register
                            </button>
                            <span
                                className="auth-modal-tab-indicator"
                                style={{
                                    transform: activeTab === 'login' ? 'translateX(0)' : 'translateX(100%)'
                                }}
                            />
                        </div>

                        <div className="auth-modal-viewport">
                            <div
                                className="auth-modal-track"
                                style={{
                                    transform: activeTab === 'login' ? 'translateX(0)' : 'translateX(-50%)'
                                }}
                            >
                                {/* Sign In Panel */}
                                <div className="auth-modal-panel">
                                    <form className="auth-modal-form" onSubmit={handleLoginSubmit}>
                                        <div className="auth-modal-header">
                                            <h3>Welcome Back</h3>
                                            <p>Sign in to continue your premium candle experience</p>
                                        </div>

                                        <div className="auth-modal-field">
                                            <label>Email Address</label>
                                            <input type="email" placeholder="name@example.com" required />
                                        </div>

                                        <div className="auth-modal-field">
                                            <label>Password</label>
                                            <input type="password" placeholder="••••••••" required />
                                        </div>

                                        <button type="submit" className="auth-modal-submit">
                                            Sign In
                                        </button>

                                        <p className="auth-modal-toggle">
                                            New to Earthglow?{' '}
                                            <button type="button" onClick={() => setActiveTab('register')}>
                                                Create an account
                                            </button>
                                        </p>
                                    </form>
                                </div>

                                {/* Register Panel */}
                                <div className="auth-modal-panel">
                                    <form className="auth-modal-form" onSubmit={handleRegisterSubmit}>
                                        <div className="auth-modal-header">
                                            <h3>Create Account</h3>
                                            <p>Register to unlock artisan rewards and track orders</p>
                                        </div>

                                        <div className="auth-modal-field">
                                            <label>Full Name</label>
                                            <input type="text" placeholder="Sahan Perera" required />
                                        </div>

                                        <div className="auth-modal-field">
                                            <label>Email Address</label>
                                            <input type="email" placeholder="name@example.com" required />
                                        </div>

                                        <div className="auth-modal-field">
                                            <label>Mobile Number</label>
                                            <input type="tel" placeholder="e.g. 0771234567" required />
                                        </div>

                                        <div className="auth-modal-field">
                                            <label>Password</label>
                                            <input type="password" placeholder="••••••••" required />
                                        </div>

                                        <button type="submit" className="auth-modal-submit">
                                            Register
                                        </button>

                                        <p className="auth-modal-toggle">
                                            Already have an account?{' '}
                                            <button type="button" onClick={() => setActiveTab('login')}>
                                                Sign in
                                            </button>
                                        </p>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    )
}

export default AuthModal
