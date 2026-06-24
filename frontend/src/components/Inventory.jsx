import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Inventory() {
    const [products, setProducts] = useState([]);
    const [name, setName] = useState('');
    const [sku, setSku] = useState('');
    const [price, setPrice] = useState('');
    const [stock, setStock] = useState('');

    // Codespace එකේ Backend URL එක (Localhost:5169 හෝ ඔයාගේ Port URL එක)
    // දැනට සාමාන්‍ය localhost එක දාමු, Codespace එකෙන් මේක auto forward කරයි
    const API_URL = 'http://localhost:5000/api/products'; 

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await axios.get(API_URL);
            setProducts(res.data);
        } catch (err) {
            console.error("Products ලෝඩ් කරන්න බැරි වුණා", err);
        }
    };

    const handleAddProduct = async (e) => {
        e.preventDefault();
        try {
            await axios.post(API_URL, {
                name,
                sku,
                price: parseFloat(price),
                stockQuantity: parseInt(stock),
                category: 'General'
            });
            setName(''); setSku(''); setPrice(''); setStock('');
            fetchProducts(); // Table එක Refresh කරන්න
            alert("Product එක සාර්ථකව ඇතුල් කරා!");
        } catch (err) {
            alert("Error එකක් ආවා!");
        }
    };

    return (
        <div style={{ padding: '20px', border: '1px solid #ccc', marginBottom: '20px' }}>
            <h2>📦 Inventory (තොග කළමනාකරණය)</h2>
            <form onSubmit={handleAddProduct} style={{ marginBottom: '20px' }}>
                <input type="text" placeholder="Product Name" value={name} onChange={e => setName(e.target.value)} required />
                <input type="text" placeholder="SKU" value={sku} onChange={e => setSku(e.target.value)} required />
                <input type="number" placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} required />
                <input type="number" placeholder="Stock Qty" value={stock} onChange={e => setStock(e.target.value)} required />
                <button type="submit">Add Product</button>
            </form>

            <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr>
                        <th>ID</th><th>Name</th><th>SKU</th><th>Price</th><th>Available Stock</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(p => (
                        <tr key={p.id}>
                            <td>{p.id}</td><td>{p.name}</td><td>{p.sku}</td><td>Rs. {p.price}</td>
                            <td style={{ color: p.stockQuantity < 5 ? 'red' : 'black', fontWeight: p.stockQuantity < 5 ? 'bold' : 'normal' }}>
                                {p.stockQuantity} {p.stockQuantity < 5 && '(Low Stock!)'}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}