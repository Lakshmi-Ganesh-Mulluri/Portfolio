const Footer = () => {
    return (
        <footer style={{
            textAlign: 'center',
            padding: '2rem',
            background: '#050505',
            color: '#666',
            marginTop: '2rem',
            borderTop: '1px solid var(--glass-border)'
        }}>
            <p>&copy; 2025 Mulluri Lakshmi Ganesh. All rights reserved.</p>
            <p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>Designed with React & Vanilla CSS</p>
        </footer>
    );
};

export default Footer;
