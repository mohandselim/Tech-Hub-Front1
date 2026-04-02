import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';

function ProductDetails() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        axios.get(`http://127.0.0.1:8000/api/products/${id}`)
            .then(res => setProduct(res.data))
            .catch(err => console.error(err));
    }, [id]);

    if (!product) return <div className="text-center mt-5">Loading...</div>;

    return (
        <div className="container" style={{ marginTop: '120px' }}>
            <div className="card shadow border-0 p-5 rounded-4">
                <div className="row">
                    <div className="col-md-6 bg-light rounded-4 d-flex align-items-center justify-content-center" style={{ minHeight: '300px' }}>
                         <img src={product.image_url} className=" display-1" alt={product.name} style={{height:'400px' }} />
                    </div>
                    <div className="col-md-6 p-4">
                        <h1 className="fw-bold">{product.name}</h1>
                        <hr />
                        <h3 className="text-primary mb-4">{product.price} EGP</h3>
                        <p className="lead text-muted">{product.description}</p>
                        <div className="mt-5">
                            <Link to="/" className="btn btn-outline-secondary px-4 rounded-pill">Back to Shop</Link>
                            <Link to={`/edit/${product.id}`} className="btn btn-warning ms-2 px-4 rounded-pill">Edit Product</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductDetails;