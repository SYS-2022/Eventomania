import React from 'react';
import { Link } from 'react-router-dom'; // Import Link

const Footer = () => {
  return (
    <div className="footer-container">
      <footer className="footer">
        <p className="footer-text">© 2025 Company, Inc</p>

        <Link
          to="/"
          className="footer-logo"
          aria-label="Home"
        >
          <svg className="bi me-2" width="40" height="32" aria-hidden="true">
            <use xlinkHref="#bootstrap"></use>
          </svg>
        </Link>

        <ul className="footer-nav">
          <li className="nav-item">
            <Link to="/" className="footer-link">Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className="footer-link">About</Link>
          </li>
          <li className="nav-item">
            <Link to="/events" className="footer-link">Events</Link>
          </li>
          <li className="nav-item">
            <Link to="/shop" className="footer-link">Shop</Link>
          </li>
          <li className="nav-item">
            <Link to="/login" className="footer-link">Login</Link>
          </li>
        </ul>
      </footer>

      {/* Inline CSS */}
      <style>{`
        .footer-container {
          width: 100%;
          background: #2c1a40;
          color: #333;
          padding: 2rem 1rem;
          box-shadow: 0 -2px 8px rgba(255, 255, 255, 0.99);
        }

        .footer {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid #dee2e6;
        }

        .footer-text {
          flex: 1 1 30%;
          margin: 0;
          color: #dee2e6;
          font-weight: 500;
        }

        .footer-logo {
          flex: 1 1 30%;
          display: flex;
          justify-content: center;
          align-items: center;
          text-decoration: none;
          color: #dee2e6;
        }

        .footer-nav {
          flex: 1 1 30%;
          list-style: none;
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          padding: 0;
          margin: 0;
        }

        .footer-link {
          text-decoration: none;
          color:#dee2e6;
          font-weight: 500;
          transition: color 0.3s ease;
        }

        .footer-link:hover {
          color: #b58fff;
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
};

export default Footer;
