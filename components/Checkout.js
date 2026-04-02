import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handlePay = (e) => {
    e.preventDefault();
    setLoading(true);

    // بنعمل تأخير بسيط عشان نحسسه إنه بجد بيشيك على الفيزا
    setTimeout(() => {
      setLoading(false);
      alert("🎉 Payment Successful! Your order is on the way.");
      navigate('/'); // نرجعه للهوم بعد النجاح
    }, 2000);
  };

  return (
    <div className="container my-5 py-5 text-white">
      <div className="row justify-content-center">
        <div className="col-md-6 bg-dark p-4 rounded shadow border border-secondary">
          <h3 className="mb-4 text-primary fw-bold text-center">Fake Secure Checkout</h3>
          <form onSubmit={handlePay}>
            <div className="mb-3">
              <label className="form-label">Card Holder Name</label>
              <input type="text" className="form-control bg-secondary text-white border-0" placeholder="Mohand Selim" required />
            </div>
            <div className="mb-3">
              <label className="form-label">Card Number</label>
              <input type="text" className="form-control bg-secondary text-white border-0" placeholder="1234 5678 9101 1121" maxLength="16" required />
            </div>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Expiry Date</label>
                <input type="text" className="form-control bg-secondary text-white border-0" placeholder="MM/YY" required />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">CVV</label>
                <input type="password" className="form-control bg-secondary text-white border-0" placeholder="***" maxLength="3" required />
              </div>
            </div>
            <button type="submit" className="btn btn-primary w-100 py-2 fw-bold mt-3" disabled={loading}>
              {loading ? "Processing..." : "Pay Now"}
            </button>
          </form>
          <p className="text-center mt-3 text-muted small">🔒 This is a demo payment system for project testing.</p>
        </div>
      </div>
    </div>
  );
};

export default Checkout;