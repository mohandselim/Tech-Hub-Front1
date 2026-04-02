import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

function EditProduct() {
    // 1. استخراج الـ id من الرابط (مثلاً /edit/5)
    const { id } = useParams();
    const navigate = useNavigate();

    // 2. تعريف الـ States للبيانات
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [description, setDescription] = useState('');

    // 3. جلب بيانات المنتج القديمة أول ما الصفحة تحمل
    useEffect(() => {
        axios.get(`http://127.0.0.1:8000/api/products/${id}`)
            .then(res => {
                setName(res.data.name);
                setPrice(res.data.price);
                setDescription(res.data.description);
            })
            .catch(err => console.error("Error fetching product:", err));
    }, [id]);

    // 4. دالة حفظ التعديلات (Update)
    const handleUpdate = (e) => {
        e.preventDefault();
        const updatedData = { name, price, description };

        // بنبعت طلب PUT للـ Backend زي ما عملنا في الـ Route
        axios.put(`http://127.0.0.1:8000/api/products/${id}`, updatedData)
            .then(() => {
                alert("Product Updated Successfully! ✨");
                navigate('/'); // الرجوع للرئيسية بعد التعديل
            })
            .catch(err => console.error("Error updating product:", err));
    };

    return (
        <div className="row justify-content-center" style={{ marginTop: '50px' }}>
            <div className="col-md-6">
                <div className="card shadow-lg border-0 rounded-4">
                    <div className="card-body p-5">
                        <h2 className="text-center fw-bold mb-4 text-primary">Edit Product</h2>
                        <form onSubmit={handleUpdate}>
                            <div className="mb-3">
                                <label className="form-label fw-semibold">Product Name</label>
                                <input 
                                    type="text" 
                                    className="form-control form-control-lg rounded-3" 
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required 
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label fw-semibold">Price (EGP)</label>
                                <input 
                                    type="number" 
                                    className="form-control form-control-lg rounded-3" 
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    required 
                                />
                            </div>
                            <div className="mb-4">
                                <label className="form-label fw-semibold">Description</label>
                                <textarea 
                                    className="form-control rounded-3" 
                                    rows="4"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    required
                                ></textarea>
                            </div>
                            <div className="d-flex gap-2">
                                <button type="submit" className="btn btn-primary btn-lg w-100 rounded-pill shadow-sm">
                                    Update Changes
                                </button>
                                <button type="button" className="btn btn-light btn-lg w-100 rounded-pill" onClick={() => navigate('/')}>
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default EditProduct;