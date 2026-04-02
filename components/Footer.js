import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-5 pb-4 mt-auto">
      <div className="container text-center text-md-start">
        <div className="row text-center text-md-start">
          
          <div className="col-md-4 col-lg-4 col-xl-4 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 fw-bold text-primary">Techno Hub</h5>
            <p>Your number one choice for laptops and mobile devices in Suez. High quality and best prices.</p>
          </div>

          <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 fw-bold text-primary">Quick Links</h5>
            <p><a href="/" className="text-white text-decoration-none">Home</a></p>
            <p><a href="/about" className="text-white text-decoration-none">About Us</a></p>
            <p><a href="/login" className="text-white text-decoration-none">Login</a></p>
          </div>

          <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 fw-bold text-primary">Contact</h5>
            <p><i className="bi bi-geo-alt me-2"></i> Suez, Egypt</p>
            <p><i className="bi bi-envelope me-2"></i> info@technohub.com</p>
          </div>

        </div>
        <hr className="mb-4" />
        <div className="row align-items-center justify-content-center">
          <p className="text-center">© 2026 Copyright: <strong className="text-primary">Mohand Selim</strong></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;