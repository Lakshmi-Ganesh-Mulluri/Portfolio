import '../styles/Contact.css';

const Contact = () => {
    return (
        <section id="contact" className="contact">
            <h2 className="section-title">Get In Touch</h2>

            <div className="contact-container">
                <div className="contact-info-cards">
                    <div className="info-card glass">
                        <h4>Email</h4>
                        <p>231fa04955@gmail.com</p>
                    </div>
                    <div className="info-card glass">
                        <h4>Phone</h4>
                        <p>+91-8341899919</p>
                    </div>
                    <div className="info-card glass">
                        <h4>Location</h4>
                        <p>Andhra Pradesh, India</p>
                    </div>
                </div>

                <form className="contact-form glass" style={{ padding: '2rem', borderRadius: '15px' }}>
                    <div className="form-group">
                        <label htmlFor="name">Your Name</label>
                        <input type="text" id="name" placeholder="John Doe" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Your Email</label>
                        <input type="email" id="email" placeholder="john@example.com" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="message">Message</label>
                        <textarea id="message" rows="5" placeholder="Your message here..." required></textarea>
                    </div>
                    <button type="submit" className="submit-btn">Send Message</button>
                </form>
            </div>
        </section>
    );
};

export default Contact;
