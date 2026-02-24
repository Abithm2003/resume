import './Experience.css'

const experiences = [
    {
        role: 'Associate Software Engineer',
        company: 'ECS Fin Inc.',
        period: 'Aug 2025 – Present',
        type: 'Full-time',
        points: [
            'Building foundational skills with development teams on enterprise financial software solutions.',
            'Applying knowledge of Java, HTML, CSS, JavaScript, SQL, and debugging techniques in real-world projects.',
            'Participating in testing, deployment, and Agile development workflows.',
        ],
        tags: ['Java', 'SQL', 'JavaScript', 'Agile'],
    },
]

export default function Experience() {
    return (
        <section id="experience" className="section exp-section">
            <div className="container">
                <div className="section-header">
                    <p className="section-eyebrow">Where I've Worked</p>
                    <h2 className="section-title">Work Experience</h2>
                    <div className="divider" />
                    <p className="section-subtitle">My professional journey so far</p>
                </div>
                <div className="timeline">
                    {experiences.map((exp, i) => (
                        <div className="timeline-item" key={i}>
                            <div className="timeline-dot" />
                            <div className="timeline-line" />
                            <div className="card timeline-card">
                                <div className="exp-header">
                                    <div>
                                        <h3 className="exp-role">{exp.role}</h3>
                                        <p className="exp-company">{exp.company}</p>
                                    </div>
                                    <div className="exp-meta">
                                        <span className="exp-period">{exp.period}</span>
                                        <span className="exp-type">{exp.type}</span>
                                    </div>
                                </div>
                                <ul className="exp-points">
                                    {exp.points.map((pt, j) => (
                                        <li key={j}>
                                            <span className="bullet">▹</span>
                                            {pt}
                                        </li>
                                    ))}
                                </ul>
                                <div className="exp-tags">
                                    {exp.tags.map(t => <span className="tag" key={t}>{t}</span>)}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
