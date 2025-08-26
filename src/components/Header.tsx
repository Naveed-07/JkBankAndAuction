import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../css/main.css';

interface HeaderProps {
    isLoggedIn: boolean;
    onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ isLoggedIn, onLogout }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <header className="site-header">
            <div className="container">
                <Link to="/" className="logo">
                    <h1>JKBanksAuction</h1>
                </Link>

                <nav className={`main-nav ${isMobileMenuOpen ? 'active' : ''}`}>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><a href="#properties">Properties</a></li>
                        <li><a href="#contact">Contact</a></li>
                        {isLoggedIn ? (
                            <>
                                <li><Link to="/admin" className="admin-btn">Manage Properties</Link></li>
                                <li><button onClick={onLogout} className="btn primary">Logout</button></li>
                            </>
                        ) : (
                            <li><Link to="/admin" className="admin-btn">Client Login</Link></li>
                        )}
                    </ul>
                </nav>

                <div className={`mobile-menu-toggle ${isMobileMenuOpen ? 'active' : ''}`} onClick={toggleMobileMenu}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </header>
    );
};

export default Header;
