import './Projects.css'

const projects = [
    {
        title: 'Online Job Portal System',
        emoji: '💼',
        description: 'A responsive job portal web application featuring job listings, login/registration, and user profile management. Ensures usability across devices through responsive layout techniques.',
        tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'SQL'],
        color: '#6c63ff',
    },
    {
        title: 'Tastico: Catering Service Management Platform',
        emoji: '🍽️',
        description: 'An intuitive UI for managing catering orders and menu customization. Built static pages using HTML & CSS, managed user input forms, and implemented data-driven interface simulations for presentation.',
        tech: ['HTML', 'CSS', 'JavaScript'],
        color: '#a78bfa',
    },
    {
        title: 'Pro Reality: Blockchain-Based Real Estate System',
        emoji: '🏡',
        description: 'A static prototype simulating property listing and digital identity verification. Focused on design and flow, applying theoretical understanding of decentralization.',
        tech: ['HTML', 'CSS', 'JavaScript', 'Blockchain'],
        color: '#38bdf8',
    },
]

export default function Projects() {
    return (
        <section id="projects" className="section projects-section">
            <div className="container">
                <div className="section-header">
                    <p className="section-eyebrow">Things I've Built</p>
                    <h2 className="section-title">Projects</h2>
                    <div className="divider" />
                    <p className="section-subtitle">A selection of my recent work and experiments</p>
                </div>
                <div className="projects-grid">
                    {projects.map((p, i) => (
                        <div className="card project-card" key={i} style={{ '--accent': p.color }}>
                            <div className="project-emoji">{p.emoji}</div>
                            <h3 className="project-title">{p.title}</h3>
                            <p className="project-desc">{p.description}</p>
                            <div className="project-tech">
                                {p.tech.map(t => <span className="tech-tag" key={t}>{t}</span>)}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
