import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from './ProductCard';

function ProductList({ addToCart, category }) {
  const [products, setProducts] = useState([]);


  const fetchProducts = () => {
    axios.get('http://127.0.0.1:8000/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      axios.delete(`http://127.0.0.1:8000/api/products/${id}`)
        .then(() => {

          setProducts(products.filter(p => p.id !== id));
        })
        .catch(err => console.log(err));
    }
  };

  // 3. منطق الفلترة (مع حماية الاسم)
  const filteredProducts = products.filter(product => {
    if (category === 'All') return true;
    if (!product || !product.name) return false;
    return product.name.toLowerCase().includes(category.toLowerCase());
  });

  return (
    <div className="row g-4 text-start mt-3">
      {filteredProducts.length > 0 ? (
        filteredProducts.map(product => (
          <div className="col-md-4 mb-4" key={product.id}>
            
            <ProductCard 
              product={product} 
              addToCart={addToCart} 
              onDelete={deleteProduct} 
            />
          </div>
        ))
      ) : (
        <div className="col-12 text-center py-5">
          <div className="alert alert-light border shadow-sm d-inline-block px-5">
            No products found for <strong>"{category}"</strong>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductList;