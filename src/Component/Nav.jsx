// src/Component/Nav.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Nav.css';

function Nav() {
  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm">
      <div className="container">
        {/* Logo */}
        <Link className="navbar-brand" to="/">
          <img
            src="https://chiripalgroup.com/img/chiripal-logo.png"
            alt="CHIRIPAL Logo"
            height="40"
          />
        </Link>

        {/* Toggler */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Links */}
        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item me-lg-4">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item me-lg-4">
              <Link className="nav-link" to="/about">About Us</Link>
            </li>
            <li className="nav-item me-lg-4">
              <Link className="nav-link" to="/csr">CSR</Link>
            </li>
            <li className="nav-item me-lg-4">
              <Link className="nav-link" to="/blogs">Blogs</Link>
            </li>
            <li className="nav-item me-lg-4">
              <Link className="nav-link" to="/contact">Contact Us</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Nav;
