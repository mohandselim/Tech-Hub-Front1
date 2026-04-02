import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar({ cartCount }) {
  const [isNavOpen, setIsNavOpen] = useState(false); // التحكم في الفتح والقفل يدويًا
  const location = useLocation();
  
  const isHome = location.pathname === "/";
  const isActive = (path) => location.pathname === path ? 'text-primary' : 'text-white';

  // دالة لقفل المنيو لما تضغط على أي لينك (عشان ميفضلش مفتوح بعد الانتقال)
  const closeNav = () => setIsNavOpen(false);

  return (
    <nav className={`navbar navbar-expand-lg navbar-dark fixed-top py-3 ${isHome && !isNavOpen ? 'bg-transparent shadow-none' : 'bg-dark shadow'}`} 
         style={{ 
           transition: '0.4s', 
           backdropFilter: isNavOpen || !isHome ? 'blur(10px)' : 'none', // حل مشكلة البلور
           zIndex: 1050 
         }}>
      <div className="container">
        <Link className="navbar-brand fw-bold fs-3 text-primary" to="/" onClick={closeNav}>
          TECH<span className="text-white">HUB</span>
        </Link>

        {/* تعديل الزرار ليعمل بالـ State بتاع React */}
        <button 
          className="navbar-toggler border-0 shadow-none" 
          type="button" 
          onClick={() => setIsNavOpen(!isNavOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* إضافة الـ Class "show" بناءً على الـ State */}
        <div className={`collapse navbar-collapse ${isNavOpen ? 'show' : ''}`} id="mainNav">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 text-center">
            <li className="nav-item">
              <Link className={`nav-link fw-bold px-3 ${isActive('/')}`} to="/" onClick={closeNav}>Home</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link fw-bold px-3 ${isActive('/about')}`} to="/about" onClick={closeNav}>About Us</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link fw-bold px-3 ${isActive('/contact')}`} to="/contact" onClick={closeNav}>Contact</Link>
            </li>
          </ul>

          <div className="d-flex align-items-center justify-content-center gap-2 flex-wrap">
            <Link to="/cart" onClick={closeNav} className="text-decoration-none d-flex align-items-center bg-secondary bg-opacity-25 rounded-pill px-3 py-1 border border-secondary border-opacity-25">
              <span className="fw-bold text-white me-2 small">Cart</span>
              <span className="badge rounded-pill bg-danger" style={{ fontSize: '0.70rem' }}>
                {cartCount}
              </span>
            </Link>
            
            <Link className={`nav-link fw-bold px-3 text-white ${isActive('/login')}`} to="/login" onClick={closeNav}>
              Login
            </Link>
            
            <Link to="/add" onClick={closeNav} className="btn btn-primary rounded-pill px-4 fw-bold shadow-sm btn-sm">
              + Add
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;