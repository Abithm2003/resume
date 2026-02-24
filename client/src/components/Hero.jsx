import { useEffect, useState } from 'react'
import './Hero.css'

const roles = ['Software Engineer', 'Java Developer', 'Web Developer', 'Problem Solver']

export default function Hero() {
    const [roleIndex, setRoleIndex] = useState(0)
    const [displayed, setDisplayed] = useState('')
    const [deleting, setDeleting] = useState(false)

    useEffect(() => {
        const role = roles[roleIndex]
        let timer
        if (!deleting && displayed.length < role.length) {
            timer = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 80)
        } else if (!deleting && displayed.length === role.length) {
            timer = setTimeout(() => setDeleting(true), 2000)
        } else if (deleting && displayed.length > 0) {
            timer = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45)
        } else if (deleting && displayed.length === 0) {
            setDeleting(false)
            setRoleIndex((roleIndex + 1) % roles.length)
        }
        return () => clearTimeout(timer)
    }, [displayed, deleting, roleIndex])

    return (
        <section id="hero" className="hero">
            <div className="hero-bg">
                <div className="orb orb-1" />
                <div className="orb orb-2" />
                <div className="grid-overlay" />
            </div>
            <div className="container hero-content">
                <div className="hero-badge">
                    <span className="badge-dot" />
                    Available for opportunities
                </div>
                <h1 className="hero-name">
                    Hi, I'm <span className="name-gradient">M Abith</span>
                </h1>
                <div className="hero-role">
                    <span className="role-prefix">I'm a </span>
                    <span className="role-typed">{displayed}<span className="cursor">|</span></span>
                </div>
                <p className="hero-desc">
                    Computer Science &amp; Engineering graduate working as an Associate Software Engineer at <span className="highlight">ECS Fin Inc.</span> Passionate about building scalable applications with Java, Python, and modern web technologies.
                </p>
                <div className="hero-actions">
                    <a href="#projects" className="btn btn-primary" onClick={e => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}>
                        View My Work
                        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </a>
                    <a href="#contact" className="btn btn-secondary" onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
                        Contact Me
                    </a>
                </div>
                <div className="hero-socials">
                    <a href="mailto:abithm264@gmail.com" className="social-link" aria-label="Email">
                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" /></svg>
                    </a>
                    <a href="https://linkedin.com/in/abithm264" target="_blank" rel="noreferrer" className="social-link" aria-label="LinkedIn">
                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                    </a>
                    <a href="https://github.com/Abithm2003" target="_blank" rel="noreferrer" className="social-link" aria-label="GitHub">
                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" /></svg>
                    </a>
                    <a href="tel:+918078310356" className="social-link" aria-label="Phone">
                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" /></svg>
                    </a>
                </div>
            </div>
            <div className="scroll-indicator">
                <div className="scroll-mouse"><div className="scroll-wheel" /></div>
                <span>Scroll down</span>
            </div>
        </section>
    )
}
