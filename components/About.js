import React from 'react';

const About = () => {
  return (
    <div className="container my-5 py-5">
      <div className="row align-items-center">
        <div className="col-md-6">
          <h2 className="fw-bold mb-4">About Techno Hub</h2>
          <p className="lead text-muted">
            Welcome to Techno Hub, the best store for laptops and phones in Suez. 
            We provide high-quality devices for students and professionals with great prices.
          </p>
          <p>
            Our goal is to help everyone find the perfect technology they need for work and study.
          </p>
        </div>
        <div className="col-md-6 text-center">
          <div className="p-5 bg-light rounded-circle shadow-sm d-inline-block">
             <i className="bi bi-laptop" style={{fontSize: '4rem', color: '#0d6efd'}}></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;