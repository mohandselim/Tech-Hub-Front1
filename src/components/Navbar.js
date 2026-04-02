import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar({ cartCount }) {
  const location = useLocation();
  const isHome = location.pathname === "/";

  const isActive = (path) => location.pathname === path ? 'text-primary' : 'text-white';

  return (
    <nav className={`navbar navbar-expand-lg navbar-dark fixed-top py-3 ${isHome ? 'bg-transparent shadow-none' : 'bg-dark shadow'}`} 
         style={{ transition: '0.4s' }}>
      <div className="container">
        <Link className="navbar-brand fw-bold fs-3 text-primary" to="/">
          TECH<span className="text-white">HUB</span>
        </Link>
        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className={`nav-link fw-bold px-3 ${isActive('/')}`} to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link fw-bold px-3 ${isActive('/about')}`} to="/about">About Us</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link fw-bold px-3 ${isActive('/contact')}`} to="/contact">Contact</Link>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-2">
            <Link to="/cart" className="text-decoration-none d-flex align-items-center bg-dark bg-opacity-25 rounded-pill px-3 py-1 border border-secondary border-opacity-25 me-2">
              <span className="fw-bold text-white me-2 small">Cart</span>
              <span className="badge rounded-pill bg-danger" style={{ fontSize: '0.70rem' }}>
                {cartCount}
              </span>
            </Link>
            <li className="nav-item list-unstyled">
              <Link className={`nav-link fw-bold px-3 me-2 ${isActive('/login')}`} to="/login">Login</Link>
            </li>
            <Link to="/add" className="btn btn-primary rounded-pill px-4 fw-bold shadow-sm btn-sm">
              + Add
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;