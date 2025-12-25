import '../styles/Skills.css';
import { FaJava, FaPython, FaHtml5, FaCss3Alt, FaJs, FaReact, FaDatabase, FaNodeJs } from 'react-icons/fa';
import { SiMongodb, SiC, SiMysql } from 'react-icons/si';

const Skills = () => {
    return (
        <section id="skills">
            <h2 className="section-title">Technical Skills</h2>

            <div className="skills-grid">
                {/* Programming Languages */}
                <div className="skill-category glass">
                    <h3>Programming Languages</h3>
                    <div className="skills-list">
                        <div className="skill-item">
                            <SiC className="skill-icon" />
                            <span className="skill-name">C</span>
                        </div>
                        <div className="skill-item">
                            <FaJava className="skill-icon" />
                            <span className="skill-name">Java</span>
                        </div>
                        <div className="skill-item">
                            <FaPython className="skill-icon" />
                            <span className="skill-name">Python</span>
                        </div>
                    </div>
                </div>

                {/* Web Technologies */}
                <div className="skill-category glass">
                    <h3>Web Technologies</h3>
                    <div className="skills-list">
                        <div className="skill-item">
                            <FaHtml5 className="skill-icon" />
                            <span className="skill-name">HTML</span>
                        </div>
                        <div className="skill-item">
                            <FaCss3Alt className="skill-icon" />
                            <span className="skill-name">CSS</span>
                        </div>
                        <div className="skill-item">
                            <FaJs className="skill-icon" />
                            <span className="skill-name">JavaScript</span>
                        </div>
                        <div className="skill-item">
                            <FaReact className="skill-icon" />
                            <span className="skill-name">React</span>
                        </div>
                        <div className="skill-item">
                            <FaNodeJs className="skill-icon" />
                            <span className="skill-name">MERN Stack</span>
                        </div>
                    </div>
                </div>

                {/* Databases */}
                <div className="skill-category glass">
                    <h3>Databases</h3>
                    <div className="skills-list">
                        <div className="skill-item">
                            <SiMysql className="skill-icon" />
                            <span className="skill-name">SQL</span>
                        </div>
                        <div className="skill-item">
                            <SiMongodb className="skill-icon" />
                            <span className="skill-name">MongoDB</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
