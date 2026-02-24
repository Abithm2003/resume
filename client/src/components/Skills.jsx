import './Skills.css'

const skillGroups = [
    {
        category: 'Languages',
        icon: '💻',
        skills: ['Java', 'Python', 'C', 'JavaScript', 'HTML', 'CSS', 'SQL'],
    },
    {
        category: 'Concepts',
        icon: '🧠',
        skills: ['OOP', 'Data Structures', 'Algorithms', 'Operating Systems', 'Computer Networks', 'RDBMS', 'SDLC', 'Unit Testing'],
    },
    {
        category: 'Databases',
        icon: '🗄️',
        skills: ['MySQL'],
    },
    {
        category: 'Soft Skills',
        icon: '🤝',
        skills: ['Team Player', 'Communication', 'Adaptable', 'Fast Learner'],
    },
]

export default function Skills() {
    return (
        <section id="skills" className="section skills-section">
            <div className="container">
                <div className="section-header">
                    <p className="section-eyebrow">What I know</p>
                    <h2 className="section-title">Technical Skills</h2>
                    <div className="divider" />
                    <p className="section-subtitle">My toolbox of technologies and competencies</p>
                </div>
                <div className="skills-grid">
                    {skillGroups.map((group) => (
                        <div className="card skills-card" key={group.category}>
                            <div className="skills-card-header">
                                <span className="skills-icon">{group.icon}</span>
                                <h3 className="skills-category">{group.category}</h3>
                            </div>
                            <div className="skills-tags">
                                {group.skills.map(skill => (
                                    <span className="skill-pill" key={skill}>{skill}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
