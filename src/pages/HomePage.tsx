import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../css/main.css";

const HomePage: React.FC = () => {
  const [likedProperties, setLikedProperties] = useState<number[]>([]);

  const handleLike = (id: number) => {
    if (likedProperties.includes(id)) {
      setLikedProperties(likedProperties.filter((pid) => pid !== id));
    } else {
      setLikedProperties([...likedProperties, id]);
    }
  };

  // Empty property list initially
  const properties: any[] = [];

  return (
    <div className="homepage">
      {/* Navbar */}
      <header className="navbar">
        <div className="container">
          <h1 className="logo">JKBanksAuction</h1>
          <nav>
            <Link to="/">Home</Link>
            <a href="#properties">Properties</a>
            <a href="#contact">Contact</a>
            <Link to="/admin" className="admin-btn">Client Login</Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content">
          <h2>Discover Premium Bank Auction Properties</h2>
          <p>Find your dream property at the best prices</p>
          <Link to="#properties" className="btn primary">Browse Properties</Link>
        </div>
      </section>

      {/* Properties Section */}
      <section id="properties" className="property-section">
        <div className="container">
          <h2>Available Properties</h2>
          {properties.length === 0 ? (
            <p className="empty-msg">No properties added yet. Client can add properties from Admin panel.</p>
          ) : (
            <div className="property-grid">
              {properties.map((property) => (
                <div key={property.id} className="property-card">
                  <img src={property.image_url} alt={property.title} />
                  <h3>{property.title}</h3>
                  <p>{property.location}, {property.city}</p>
                  <p>₹{property.price.toLocaleString()}</p>
                  <button
                    className={`like-btn ${likedProperties.includes(property.id) ? "liked" : ""}`}
                    onClick={() => handleLike(property.id)}
                  >
                    ♥ Like
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact/Footer */}
      <footer id="contact" className="site-footer">
        <div className="container footer-content">
          <div>
            <h3>Contact Us</h3>
            <p><i className="fas fa-phone"></i> +91 7667666875</p>
            <p><i className="fas fa-envelope"></i> contact@jkbanksauction.com</p>
            <p><i className="fas fa-map-marker-alt"></i> No 9 Salamath Nagar 1st Street</p>
          </div>
          <div>
            <h3>Follow Us</h3>
            <div className="social-links">
              <a href="#"><i className="fab fa-facebook"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-whatsapp"></i></a>
            </div>
          </div>
        </div>
        <p className="copyright">© {new Date().getFullYear()} JKBanksAuction. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default HomePage;
