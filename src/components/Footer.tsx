import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../css/main.css';

const Footer: React.FC = () => {
    const [currentYear, setCurrentYear] = useState<number>(new Date().getFullYear());

    useEffect(() => {
        const intervalId = setInterval(() => {
            setCurrentYear(new Date().getFullYear());
        }, 60000);
        return () => clearInterval(intervalId);
    }, []);

    return (
        <footer className="site-footer" id="contact">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><a href="#properties">Properties</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h3>Contact Us</h3>
                        <p><i className="fas fa-phone"></i> Jaffar: 7667666875</p>
                        <p><i className="fas fa-phone"></i> Afsal: 9677700539</p>
                        <p><i className="fas fa-map-marker-alt"></i> No 9 Salamath Nagar 1st Street</p>
                    </div>

                    <div className="footer-section">
                        <h3>Connect With Us</h3>
                        <div className="social-links">
                            <a href="https://www.instagram.com/jkbanksauction" target="_blank" rel="noopener noreferrer">
                                <img src="/images/instagram.jpg" alt="Instagram" style={{ width: '30px', height: '30px' }} />
                            </a>
                            <a href="https://www.facebook.com/share/1B3sQp98W2/" target="_blank" rel="noopener noreferrer">
                                <img src="/images/facebook.png" alt="Facebook" style={{ width: '30px', height: '30px' }} />
                            </a>
                            <a href="https://whatsapp.com/channel/0029Va5g0Sx65yD4Wdogl63p" target="_blank" rel="noopener noreferrer">
                                <img src="/images/whatsapp.jpg" alt="WhatsApp" style={{ width: '30px', height: '30px' }} />
                            </a>
                        </div>
                    </div>
                </div>
                <div className="copyright">
                    <p>&copy; {currentYear} JKBanksAuction. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
