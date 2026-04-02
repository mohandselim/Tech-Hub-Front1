import React, { useState } from 'react';
import ProductList from './ProductList';

function Home({ addToCart }) {
  // الحالة الافتراضية للفلترة
  const [selectedCategory, setSelectedCategory] = useState('All');

  // الكلمات اللي هيدور عليها في اسم المنتج (تأكد إنها موجودة في أسامي منتجاتك)
  const categories = ['All', 'Laptop', 'iPhone', 'Samsung', 'Watch'];

  const heroImg = "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2048";

  return (
    <>
      {/* 1. الهيرو سيكشن - كبير ومالي الشاشة */}
      <div className="hero-section text-center text-white d-flex align-items-center justify-content-center"
           style={{
             backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.75)), url(${heroImg})`,
             backgroundSize: 'cover',
             backgroundPosition: 'center',
             minHeight: '90vh',
             marginTop: '-90px'
           }}>
        <div className="container mt-5">
          <h1 className="display-2 fw-bold mb-4 mt-5">Unleash The Power of <span className="text-primary">Next-Gen</span> Tech</h1>
          <p className="lead fs-4 mb-5 mx-auto opacity-75" style={{ maxWidth: '800px' }}>
            Discover the ultimate collection of high-performance laptops and smartphones.
          </p>
          <a href="#products" className="btn btn-primary btn-lg rounded-pill px-5 py-3 fw-bold shadow">Shop Now</a>
        </div>
      </div>

      {/* 2. قسم المنتجات والفلترة */}
      <div id="products" className="container py-5 text-center">
        <h2 className="fw-bold mb-5 display-5">Featured Products</h2>

        {/* أزرار الفلترة - بتغير الـ State */}
        <div className="d-flex justify-content-center gap-2 mb-5 flex-wrap">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`btn rounded-pill px-4 fw-bold transition ${selectedCategory === cat ? 'btn-primary shadow' : 'btn-outline-dark'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* استدعاء قائمة المنتجات مع تمرير الكاتيجوري المختارة */}
        <ProductList addToCart={addToCart} category={selectedCategory} />
      </div>
    </>
  );
}

export default Home;