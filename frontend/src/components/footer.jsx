import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <div className="footer-container">
      <footer className="footer">
        <p className="footer-text">© 2025 Eventomania, Inc</p>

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

      <style>{`
        .footer-container {
          width: 100%;
          background: #2c1a40;
          padding: 1rem;
          box-shadow: 0 -2px 8px rgba(255, 255, 255, 0.99);
        }

        .footer {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          text-align: center;
          border-top: 1px solid #dee2e6;
        }

        .footer-text {
          color: #dee2e6;
          font-weight: 500;
          margin: 0.3rem 0;
          flex: 1 1 100%;
        }

        .footer-nav {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 1rem;
          list-style: none;
          padding: 0;
          margin: 0;
          flex: 1 1 100%;
        }

        .footer-link {
          text-decoration: none;
          color: #dee2e6;
          font-weight: 500;
          transition: color 0.3s ease;
        }

        .footer-link:hover {
          color: #b58fff;
          text-decoration: underline;
        }

        @media (min-width: 768px) {
          .footer {
            flex-direction: row;
            text-align: left;
          }

          .footer-text {
            flex: 1 1 auto;
            text-align: left;
          }

          .footer-nav {
            justify-content: flex-end;
            flex: 1 1 auto;
          }
        }
      `}</style>
    </div>
  );
};

export default Footer;