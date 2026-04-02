import React, { useState } from 'react';

function ContactUs() {
    const [status, setStatus] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // هنا ممكن تربطها بـ API في لارافيل لو حابب، بس حالياً هنخليها تجريبية
        setStatus('Thank you! Your message has been sent to TechHub support.');
        e.target.reset();
    };

    return (
        <div className="container" style={{ marginTop: '50px' }}>
            <div className="row justify-content-center">
                <div className="mt-5 col-md-8 col-lg-6">
                    <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
                        <div className="bg-primary p-4 text-center text-white">
                            <h2 className="fw-bold mb-0">Get in Touch</h2>
                            <p className="mb-0 ">We'd love to hear from you!</p>
                        </div>
                        <div className="card-body p-5">
                            {status && <div className="alert alert-success rounded-3 mb-4">{status}</div>}
                            
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label fw-bold">Full Name</label>
                                    <input type="text" className="form-control border-2" placeholder="Your Name" required />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label fw-bold">Email Address</label>
                                    <input type="email" className="form-control border-2" placeholder="name@example.com" required />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label fw-bold">Subject</label>
                                    <select className="form-select border-2">
                                        <option>Order Inquiry</option>
                                        <option>Technical Support</option>
                                        <option>Feedback</option>
                                    </select>
                                </div>
                                <div className="mb-4">
                                    <label className="form-label fw-bold">Message</label>
                                    <textarea className="form-control border-2" rows="4" placeholder="How can we help you?" required></textarea>
                                </div>
                                <button type="submit" className="btn btn-primary w-100 py-2 fw-bold rounded-pill">
                                    Send Message
                                </button>
                            </form>

                            <div className="mt-5 pt-4 border-top text-center">
                                <h6 className="text-muted mb-3">Or find us at:</h6>
                                <p className="small mb-1">📍 Suez, Egypt - WE School</p>
                                <p className="small">📧 support@techhub.com</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ContactUs;