import React from 'react';
import { Link } from 'react-router-dom';

function Cart({ cart, setCart }) {
    // دالة حذف منتج من السلة
    const removeFromCart = (index) => {
        const newCart = cart.filter((_, i) => i !== index);
        setCart(newCart);
    };

    // حساب المجموع النهائي بذكاء
    const totalPrice = cart.reduce((acc, item) => acc + parseFloat(item.price || 0), 0);

    return (
        <div className="container mt-5 pt-5 pb-5 text-white" style={{ minHeight: '80vh' }}>
            <h2 className="fw-bold mb-4">
                <i className="bi bi-cart3 text-primary me-2"></i> Shopping Cart
            </h2>

            {cart.length === 0 ? (
                /* شكل السلة لما تكون فاضية */
                <div className="text-center py-5 bg-dark border border-secondary rounded-4 shadow-lg">
                    <div className="mb-4">
                        <i className="bi bi-cart-x text-muted" style={{ fontSize: '5rem' }}></i>
                    </div>
                    <h4 className="text-muted">Your cart is empty!</h4>
                    <p className="text-muted mb-4">Looks like you haven't added any tech gadgets yet.</p>
                    <Link to="/" className="btn btn-primary rounded-pill px-5 py-2 fw-bold shadow-sm">
                        Go to Store
                    </Link>
                </div>
            ) : (
                <div className="row g-4">
                    {/* قائمة المنتجات على اليسار */}
                    <div className="col-lg-8">
                        {cart.map((item, index) => (
                            <div key={index} className="card mb-3 bg-dark border-secondary shadow-sm rounded-4 overflow-hidden" style={{ border: '1px solid #333' }}>
                                <div className="card-body p-3">
                                    <div className="row align-items-center">
                                        {/* معالجة ظهور الصورة بشكل احترافي */}
                                        <div className="col-4 col-md-2">
                                            <div className="bg-white rounded p-1 d-flex align-items-center justify-content-center" style={{ height: '80px' }}>
                                                <img 
                                                    src={item.image_url} 
                                                    alt={item.name} 
                                                    className="img-fluid rounded" 
                                                    style={{ maxHeight: '100%', objectFit: 'contain' }} 
                                                />
                                            </div>
                                        </div>
                                        {/* تفاصيل المنتج */}
                                        <div className="col-5 col-md-7">
                                            <h6 className="fw-bold mb-1 text-white">{item.name}</h6>
                                            <p className="text-primary fw-bold mb-0">${parseFloat(item.price).toLocaleString()}</p>
                                        </div>
                                        {/* زرار الحذف */}
                                        <div className="col-3 col-md-3 text-end">
                                            <button className="btn btn-outline-danger border-0 btn-sm" onClick={() => removeFromCart(index)}>
                                                <i className="bi bi-trash3-fill fs-5"></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* ملخص الطلب على اليمين */}
                    <div className="col-lg-4">
                        <div className="card border-0 shadow-lg rounded-4 p-4 bg-dark text-white border border-secondary" style={{ border: '1px solid #444' }}>
                            <h5 className="mb-4 fw-bold border-bottom border-secondary pb-2">Order Summary</h5>
                            <div className="d-flex justify-content-between mb-3">
                                <span className="text-muted">Subtotal:</span>
                                <span className="fw-bold">${totalPrice.toFixed(2)}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-3">
                                <span className="text-muted">Shipping:</span>
                                <span className="text-success fw-bold">FREE</span>
                            </div>
                            <hr className="border-secondary" />
                            <div className="d-flex justify-content-between mb-4 fs-4 fw-bold">
                                <span>Total:</span>
                                <span className="text-primary">${totalPrice.toFixed(2)}</span>
                            </div>
                            
                            {/* الزرار اللي بيروح لصفحة الدفع اللي عملناها */}
                            <Link to="/checkout" className="btn btn-primary w-100 rounded-pill fw-bold py-3 shadow-sm mb-3">
                                Checkout Now <i className="bi bi-arrow-right ms-2"></i>
                            </Link>
                            
                            <Link to="/" className="text-center d-block text-muted text-decoration-none small hover-primary">
                                <i className="bi bi-arrow-left me-1"></i> Continue Shopping
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Cart;