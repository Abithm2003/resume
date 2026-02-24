import './About.css'

export default function About() {
    return (
        <section id="about" className="section about-section">
            <div className="container">
                <div className="about-grid">
                    <div className="about-text">
                        <div className="section-header">
                            <p className="section-eyebrow">Get to know me</p>
                            <h2 className="section-title">About Me</h2>
                            <div className="divider" />
                        </div>
                        <p className="about-para">
                            I'm a <strong>Computer Science and Engineering</strong> graduate currently working as an <strong>Associate Software Engineer at ECS Fin Inc.</strong> I'm passionate about writing clean, efficient code and solving complex problems.
                        </p>
                        <p className="about-para">
                            My toolkit includes <strong>Java, Python, C, HTML, CSS, JavaScript,</strong> and <strong>SQL</strong>. I have hands-on experience with Object-Oriented Programming, Data Structures, Operating Systems, RDBMS, and Agile workflows.
                        </p>
                        <p className="about-para">
                            I thrive in collaborative environments and pride myself on being adaptable, a fast learner, and an excellent communicator. I'm actively looking to take on challenges that push my technical skills further.
                        </p>
                        <div className="about-stats">
                            <div className="stat-item">
                                <span className="stat-value">6.3</span>
                                <span className="stat-label">CGPA</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-value">3+</span>
                                <span className="stat-label">Projects Built</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-value">3+</span>
                                <span className="stat-label">Certifications</span>
                            </div>
                        </div>
                        <div className="about-info">
                            <div className="info-item">
                                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" /></svg>
                                Postal Quarters, Near Post Office, Peermade, Idukki, Kerala – 685531
                            </div>
                            <div className="info-item">
                                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" /></svg>
                                abithm264@gmail.com
                            </div>
                            <div className="info-item">
                                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" /></svg>
                                +91 80783 10356
                            </div>
                        </div>
                    </div>
                    <div className="about-visual">
                        <div className="avatar-card">
                            <div className="avatar-circle">
                                <span className="avatar-initials">MA</span>
                            </div>
                            <div className="avatar-ring" />
                            <div className="avatar-ring ring-2" />
                            <div className="floating-badge badge-java">Java</div>
                            <div className="floating-badge badge-python">Python</div>
                            <div className="floating-badge badge-sql">SQL</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
