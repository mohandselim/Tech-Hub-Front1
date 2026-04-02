import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function AddProduct() {
    // 1. تعريف الـ States لجميع حقول الفورم
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState(''); // حقل القسم الجديد
    const [imageUrl, setImageUrl] = useState(''); // حقل رابط الصورة الجديد
    
    const [loading, setLoading] = useState(false); // لإظهار حالة التحميل
    const [error, setError] = useState(''); // لإظهار الأخطاء
    const navigate = useNavigate(); // للانتقال بين الصفحات

    // قائمة الأقسام المقترحة (لجعل الاختيار أسهل للمستخدم)
    const categories = ['Laptops', 'Phones', 'Accessories', 'Audio', 'Watches'];

    // 2. دالة التعامل مع إرسال الفورم (Submit)
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // تجميع البيانات في كائن واحد
        const productData = {
            name,
            description,
            price,
            category: category || 'General', // إذا لم يختار قسم، يضع 'General'
            image_url: imageUrl || null // إذا لم يضع رابط صورة، يبعت null
        };

        try {
            // إرسال البيانات للـ Backend (Laravel API)
            await axios.post('http://127.0.0.1:8000/api/products', productData);
            
            // إظهار رسالة نجاح (ممكن استبدالها بـ Toast لاحقاً)
            alert('Product added successfully to TechHub! 🚀');
            
            // العودة للصفحة الرئيسية لعرض المنتج الجديد
            navigate('/'); 
        } catch (err) {
            // التعامل مع الأخطاء (مثلاً خطأ في الـ Validation من الباك)
            console.error('Error adding product:', err);
            setError('Failed to add product. Please check your data or server connection.');
        } finally {
            setLoading(false); // إيقاف حالة التحميل
        }
    };

    return (
        <div className="row justify-content-center" style={{ marginTop: '50px' }}>
            <div className="col-md-8 col-lg-6">
                <div className="card shadow-lg border-0 rounded-5 overflow-hidden">
                    {/* رأس الكارت بتصميم مودرن */}
                    <div className="mt-5 bg-primary p-4 text-center">
                        <h2 className="fw-bold mb-0 text-white">Add New product</h2>
                        <p className="text-light mb-0">Fill in the details to list a new tech product.</p>
                    </div>

                    <div className="card-body p-5">
                        {/* عرض رسالة خطأ إذا وجدت */}
                        {error && <div className="alert alert-danger rounded-3 p-3 mb-4">{error}</div>}

                        <form onSubmit={handleSubmit}>
                            {/* 1. اسم المنتج */}
                            <div className="mb-3">
                                <label className="form-label fw-semibold text-secondary">Product Name *</label>
                                <input 
                                    type="text" 
                                    className="form-control form-control-lg border-2 rounded-3" 
                                    placeholder="e.g., iPhone 15 Pro Max"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required 
                                />
                            </div>

                            <div className="row">
                                {/* 2. السعر */}
                                <div className="col-md-6 mb-3">
                                    <label className="form-label fw-semibold text-secondary">Price ($) *</label>
                                    <input 
                                        type="number" 
                                        step="0.01" // للسماح بالكسور العشرية
                                        className="form-control form-control-lg border-2 rounded-3" 
                                        placeholder="0.00"
                                        value={price}
                                        onChange={(e) => setPrice(e.target.value)}
                                        required 
                                    />
                                </div>
                                {/* 3. القسم (Category) */}
                                <div className="col-md-6 mb-3">
                                    <label className="form-label fw-semibold text-secondary">Category *</label>
                                    <select 
                                        className="form-select form-select-lg border-2 rounded-3"
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        required
                                    >
                                        <option value="" disabled>Select Category</option>
                                        {categories.map(cat => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* 4. رابط الصورة */}
                            <div className="mb-3">
                                <label className="form-label fw-semibold text-secondary">Product Image URL (Optional)</label>
                                <input 
                                    type="url" // للتأكد إنه رابط صحيح
                                    className="form-control form-control-lg border-2 rounded-3" 
                                    placeholder="Paste image link from Unsplash, etc."
                                    value={imageUrl}
                                    onChange={(e) => setImageUrl(e.target.value)}
                                />
                                <small className="text-muted fs-7 mt-1 d-block">Pro tip: Use high-quality Unsplash links.</small>
                            </div>

                            {/* 5. الوصف */}
                            <div className="mb-4">
                                <label className="form-label fw-semibold text-secondary">Description *</label>
                                <textarea 
                                    className="form-control border-2 rounded-3" 
                                    rows="4"
                                    placeholder="Describe the product's features and specs..."
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    required
                                ></textarea>
                            </div>

                            {/* أزرار التحكم */}
                            <div className="d-flex gap-2 pt-3">
                                <button 
                                    type="submit" 
                                    className="btn btn-primary btn-lg w-100 rounded-pill fw-bold shadow-sm"
                                    disabled={loading} // تعطيل الزرار أثناء التحميل
                                >
                                    {loading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2"></span>
                                            Listing Product...
                                        </>
                                    ) : (
                                        'List Product in TechHub'
                                    )}
                                </button>
                                <Link 
                                    to="/" 
                                    className="btn btn-light btn-lg rounded-pill fw-bold text-muted"
                                >
                                    Cancel
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AddProduct;