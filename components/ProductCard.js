import React from 'react';
import { Link } from 'react-router-dom';

function ProductCard({ product, onDelete, addToCart }) {
  return (
    <div className="card h-100 border-0 shadow-sm rounded-3 overflow-hidden">
      <img src={product.image_url} className="card-img-top" alt={product.name} style={{ height: '180px', objectFit: 'cover' }} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title fw-bold">{product.name}</h5>
        <p className="text-primary fw-bold mb-3">${product.price}</p>
        <div className="d-grid gap-2">
          <button className="btn btn-warning fw-bold rounded-pill" onClick={() => addToCart(product)}>Add to Cart 🛒</button>
          <div className="d-flex gap-2">
            <Link to={`/product/details/${product.id}`} className="btn btn-outline-dark btn-sm flex-grow-1 rounded-pill">Details</Link>
            <button onClick={() => onDelete(product.id)} className="btn btn-outline-danger btn-sm rounded-pill"><i className="bi bi-trash"></i></button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;