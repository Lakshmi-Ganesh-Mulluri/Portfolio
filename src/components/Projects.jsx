import '../styles/Projects.css';

const Projects = () => {
    return (
        <section id="projects">
            <h2 className="section-title">Projects</h2>

            <div className="projects-grid">
                <div className="project-card glass">
                    <div className="project-info">
                        <h3 className="project-title">Hospital Management System (HMS)</h3>
                        <p className="project-tech">Technologies: React, MongoDB</p>

                        <ul className="project-desc">
                            <li>Developed a full-stack web application to manage hospital operations digitally.</li>
                            <li>Streamlined appointment scheduling, patient records, billing, and medical data.</li>
                            <li>Reduced paperwork and human errors through centralized data management.</li>
                            <li>Configured backend services using MongoDB.</li>
                        </ul>

                        {/* <div c lassName="project-links">
               <a href="#" className="project-link">View Demo</a>
               <a href="#" className="project-link">GitHub</a> 
            </div> */}
                    </div>
                </div>

                {/* Placeholder for more projects if needed */}
                {/* <div className="project-card glass">
           ...
        </div> */}
            </div>
        </section>
    );
};

export default Projects;
