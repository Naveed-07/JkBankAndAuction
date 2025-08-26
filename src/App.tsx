import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ClientLogin from './pages/ClientLogin';
import PropertyManager from './pages/PropertyManager';
import Header from './components/Header';
import Footer from './components/Footer';
import "./css/main.css";
import "./css/responsive.css";

const App: React.FC = () => {
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

    const handleLogout = () => {
        setIsLoggedIn(false);
    };

    return (
        <Router>
            <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} />
            <main className="main-content">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route
                        path="/admin"
                        element={
                            isLoggedIn ? (
                                <PropertyManager />
                            ) : (
                                <ClientLogin onLogin={() => setIsLoggedIn(true)} />
                            )
                        }
                    />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </main>
            <Footer />
        </Router>
    );
};

export default App;
