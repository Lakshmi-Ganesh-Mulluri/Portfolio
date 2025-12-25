import '../styles/Hero.css';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-background-glow"></div>

            <div className="hero-content">
                <h2>Hello, I'm</h2>
                <h1>Mulluri Lakshmi Ganesh</h1>
                <p style={{ maxWidth: '600px', margin: '0 auto 2rem auto', color: '#ccc' }}>
                    B.Tech Computer Science student passionate about building scalable web applications
                    and solving real-world problems through technology.
                </p>

                <div className="hero-buttons">
                    <a href="#projects" className="btn btn-primary">View Work</a>
                    <a href="#contact" className="btn btn-secondary">Contact Me</a>
                </div>

                <div className="hero-socials">
                    <a href="mailto:231fa04955@gmail.com" className="social-icon" title="Email"><FaEnvelope /></a>
                    <a href="tel:+918341899919" className="social-icon" title="Phone"><FaPhone /></a>
                    {/* Add GitHub/LinkedIn if available in future */}
                    <a href="#" className="social-icon" title="GitHub"><FaGithub /></a>
                    <a href="#" className="social-icon" title="LinkedIn"><FaLinkedin /></a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
