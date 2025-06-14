import React from 'react';
import { Link } from 'react-router-dom'; // Import Link

const Footer = () => {
  return (
    <div className="container">
      <footer className="d-flex flex-wrap justify-content-between align-items-center py-3 my-4 border-top">
        <p className="col-md-4 mb-0 text-body-secondary">© 2025 Company, Inc</p>

        <Link
          to="/"
          className="col-md-4 d-flex align-items-center justify-content-center mb-3 mb-md-0 me-md-auto link-body-emphasis text-decoration-none"
          aria-label="Bootstrap"
        >
          <svg className="bi me-2" width="40" height="32" aria-hidden="true">
            <use xlinkHref="#bootstrap"></use>
          </svg>
        </Link>

        <ul className="nav col-md-4 justify-content-end">
          <li className="nav-item">
            <Link to="/" className="nav-link px-2 text-body-secondary">
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className="nav-link px-2 text-body-secondary">
              About
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/events" className="nav-link px-2 text-body-secondary">
              Events
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/shop" className="nav-link px-2 text-body-secondary">
              Shop
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/login" className="nav-link px-2 text-body-secondary">
              Login
            </Link>
          </li>
        </ul>
      </footer>
    </div>
  );
};

export default Footer;
