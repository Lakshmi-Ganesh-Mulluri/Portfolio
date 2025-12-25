import '../styles/About.css';
import { FaCheckCircle } from 'react-icons/fa';

const About = () => {
    return (
        <section id="about" className="about">
            <h2 className="section-title">About Me</h2>

            <div className="about-grid">
                <div className="about-text">
                    <h3>Career Objective</h3>
                    <p>
                        To become a skilled and disciplined software engineer capable of solving real-world problems
                        through technology and innovation.
                    </p>

                    <h3>Strengths</h3>
                    <div className="strengths-container">
                        <span className="strength-tag">Highly Disciplined</span>
                        <span className="strength-tag">Self-Motivated</span>
                        <span className="strength-tag">Quick Learner</span>
                        <span className="strength-tag">Team Player</span>
                        <span className="strength-tag">Detail Oriented</span>
                    </div>

                    <h3 style={{ marginTop: '2rem' }}>Achievements</h3>
                    <ul className="achievements-list">
                        <li><FaCheckCircle color="var(--primary-color)" /> Consistently working on full-stack web development projects.</li>
                        <li><FaCheckCircle color="var(--primary-color)" /> Participated in web development-based hackathons.</li>
                    </ul>
                </div>

                <div className="education-timeline glass" style={{ padding: '2rem', borderRadius: '15px' }}>
                    <h3 style={{ marginBottom: '1.5rem' }}>Education</h3>
                    <div className="timeline">
                        <div className="timeline-item">
                            <h4 className="timeline-title">B.Tech - Computer Science and Engineering</h4>
                            <span className="timeline-place">Vignan's University, Andhra Pradesh</span>
                            <span className="timeline-year">2023 – 2027</span>
                        </div>
                        <div className="timeline-item">
                            <h4 className="timeline-title">Intermediate (MPC)</h4>
                            <span className="timeline-place">Sri Chaitanya Junior College, Ongole</span>
                            <span className="timeline-year">2021 – 2023</span>
                        </div>
                        <div className="timeline-item">
                            <h4 className="timeline-title">SSC (Secondary School)</h4>
                            <span className="timeline-place">Nirmala High School, Ongole</span>
                            <span className="timeline-year">2020 – 2021</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
