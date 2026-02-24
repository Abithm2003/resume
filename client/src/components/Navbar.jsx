import { useState, useEffect } from 'react'
import './Navbar.css'

const links = ['About', 'Experience', 'Education', 'Skills', 'Projects', 'Certifications', 'Contact']

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const handleNav = (id) => {
        setMenuOpen(false)
        document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="nav-container">
                <a className="logo" href="#hero" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                    <span className="logo-bracket">&lt;</span>Abith<span className="logo-bracket">/&gt;</span>
                </a>
                <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
                    {links.map(l => (
                        <li key={l}>
                            <button className="nav-link" onClick={() => handleNav(l)}>{l}</button>
                        </li>
                    ))}
                </ul>
                <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
                    <span className={menuOpen ? 'open' : ''} />
                    <span className={menuOpen ? 'open' : ''} />
                    <span className={menuOpen ? 'open' : ''} />
                </button>
            </div>
        </nav>
    )
}
