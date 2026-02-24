import './Education.css'

const education = [
    {
        degree: 'B.Tech in Computer Science and Engineering',
        school: 'Rajiv Gandhi Institute of Technology, Kottayam',
        period: '2021 – 2025',
        detail: 'CGPA: 6.3',
        icon: '🎓',
    },
    {
        degree: 'Higher Secondary Education',
        school: 'St Pius X English School, Kuttikanam, Peermade',
        period: '2020 – 2021',
        detail: 'Percentage: 92.8%',
        icon: '🏫',
    },
]

export default function Education() {
    return (
        <section id="education" className="section edu-section">
            <div className="container">
                <div className="section-header">
                    <p className="section-eyebrow">Academic Background</p>
                    <h2 className="section-title">Education</h2>
                    <div className="divider" />
                    <p className="section-subtitle">My academic journey and qualifications</p>
                </div>
                <div className="edu-grid">
                    {education.map((e, i) => (
                        <div className="card edu-card" key={i}>
                            <div className="edu-icon">{e.icon}</div>
                            <div className="edu-body">
                                <h3 className="edu-degree">{e.degree}</h3>
                                <p className="edu-school">{e.school}</p>
                                <div className="edu-footer">
                                    <span className="edu-period">{e.period}</span>
                                    <span className="edu-detail">{e.detail}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
