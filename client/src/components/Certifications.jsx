import './Certifications.css'

const certs = [
    {
        title: 'Java Basics – HackerRank',
        date: 'July 2025',
        description: 'Validated Java programming fundamentals.',
        icon: '☕',
        color: '#f89820',
    },
    {
        title: 'Responsive Web Design – freeCodeCamp',
        date: 'June 2025',
        description: 'Mastered HTML, CSS, and responsive layouts.',
        icon: '🎨',
        color: '#6c63ff',
    },
    {
        title: 'Git and GitHub – Udemy',
        date: 'December 2024',
        description: 'Hands-on version control and collaboration skills.',
        icon: '🐙',
        color: '#a78bfa',
    },
]

export default function Certifications() {
    return (
        <section id="certifications" className="section certs-section">
            <div className="container">
                <div className="section-header">
                    <p className="section-eyebrow">Credentials</p>
                    <h2 className="section-title">Certifications</h2>
                    <div className="divider" />
                    <p className="section-subtitle">Verified skills and professional achievements</p>
                </div>
                <div className="certs-grid">
                    {certs.map((c, i) => (
                        <div className="card cert-card" key={i}>
                            <div className="cert-icon-wrap" style={{ background: `${c.color}20`, border: `1px solid ${c.color}40` }}>
                                <span className="cert-icon">{c.icon}</span>
                            </div>
                            <div className="cert-body">
                                <h3 className="cert-title">{c.title}</h3>
                                <p className="cert-desc">{c.description}</p>
                                <span className="cert-date">{c.date}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
