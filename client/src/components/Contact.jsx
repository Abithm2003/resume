import { useState } from 'react'
import './Contact.css'

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', message: '' })
    const [status, setStatus] = useState(null)
    const [loading, setLoading] = useState(false)

    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

    const handleSubmit = async e => {
        e.preventDefault()
        setLoading(true)
        setStatus(null)
        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            })
            if (res.ok) {
                setStatus('success')
                setForm({ name: '', email: '', message: '' })
            } else {
                setStatus('error')
            }
        } catch {
            setStatus('error')
        }
        setLoading(false)
    }

    return (
        <section id="contact" className="section contact-section">
            <div className="container">
                <div className="section-header">
                    <p className="section-eyebrow">Let's Talk</p>
                    <h2 className="section-title">Get In Touch</h2>
                    <div className="divider" />
                    <p className="section-subtitle">Have an opportunity or just want to say hi? My inbox is always open.</p>
                </div>
                <div className="contact-grid">
                    <div className="contact-info">
                        <h3 className="contact-heading">Contact Information</h3>
                        <div className="contact-items">
                            <a href="mailto:abithm264@gmail.com" className="contact-item">
                                <div className="contact-item-icon">
                                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" /></svg>
                                </div>
                                <div>
                                    <p className="contact-item-label">Email</p>
                                    <p className="contact-item-value">abithm264@gmail.com</p>
                                </div>
                            </a>
                            <a href="tel:+918078310356" className="contact-item">
                                <div className="contact-item-icon">
                                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" /></svg>
                                </div>
                                <div>
                                    <p className="contact-item-label">Phone</p>
                                    <p className="contact-item-value">+91 80783 10356</p>
                                </div>
                            </a>
                            <a href="https://linkedin.com/in/abithm264" target="_blank" rel="noreferrer" className="contact-item">
                                <div className="contact-item-icon">
                                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                                </div>
                                <div>
                                    <p className="contact-item-label">LinkedIn</p>
                                    <p className="contact-item-value">linkedin.com/in/abithm264</p>
                                </div>
                            </a>
                            <a href="https://github.com/Abithm2003" target="_blank" rel="noreferrer" className="contact-item">
                                <div className="contact-item-icon">
                                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" /></svg>
                                </div>
                                <div>
                                    <p className="contact-item-label">GitHub</p>
                                    <p className="contact-item-value">github.com/Abithm2003</p>
                                </div>
                            </a>
                            <div className="contact-location">
                                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" /></svg>
                                Peermade, Idukki, Kerala – 685531
                            </div>
                        </div>
                    </div>
                    <form id="contact-form" className="contact-form card" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input
                                id="name" name="name" type="text" placeholder="Your Name"
                                value={form.name} onChange={handleChange} required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input
                                id="email" name="email" type="email" placeholder="your@email.com"
                                value={form.email} onChange={handleChange} required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea
                                id="message" name="message" placeholder="Your message..." rows={5}
                                value={form.message} onChange={handleChange} required
                            />
                        </div>
                        {status === 'success' && (
                            <div className="form-success">✅ Message sent! I'll get back to you soon.</div>
                        )}
                        {status === 'error' && (
                            <div className="form-error">❌ Something went wrong. Try again later.</div>
                        )}
                        <button type="submit" className="btn btn-primary submit-btn" disabled={loading}>
                            {loading ? 'Sending...' : 'Send Message'}
                            {!loading && (
                                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    )
}
