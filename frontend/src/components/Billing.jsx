import React, { useState } from 'react';
import axios from 'axios';

export default function Billing() {
    const [customerName, setCustomerName] = useState('');
    const [productId, setProductId] = useState('');
    const [quantity, setQuantity] = useState('');
    const [invoiceItems, setInvoiceItems] = useState([]);

    const INVOICE_API = 'http://localhost:5000/api/invoices';

    const handleAddItem = () => {
        if (!productId || !quantity) return;
        setInvoiceItems([...invoiceItems, {
            productId: parseInt(productId),
            quantity: parseInt(quantity),
            unitPrice: 0 // Backend එකෙන් මේක handle කරගනියි, නැත්නම් UI එකෙන් දාන්න පුළුවන්
        }]);
        setProductId('');
        setQuantity('');
    };

    const handleGenerateInvoice = async () => {
        if (!customerName || invoiceItems.length === 0) {
            alert("කරුණාකර විස්තර ඇතුලත් කරන්න!");
            return;
        }

        try {
            const invoiceData = {
                invoiceNumber: "INV-" + Math.floor(Math.random() * 90000 + 10000),
                customerName,
                totalAmount: 0, // Backend එකෙන් හෝ frontend එකෙන් calculate කරන්න පුළුවන්
                invoiceItems
            };

            await axios.post(INVOICE_API, invoiceData);
            alert("Invoice එක සාර්ථකව නිර්මාණය කරා! Stock එක යාවත්කාලීන වුණා.");
            setCustomerName('');
            setInvoiceItems([]);
        } catch (err) {
            alert("Invoice එක දාන්න බැරි වුණා: " + err.response?.data || err.message);
        }
    };

    return (
        <div style={{ padding: '20px', border: '1px solid #ccc' }}>
            <h2>🧾 Billing System (බිල්පත් නිකුත් කිරීම)</h2>
            <input type="text" placeholder="Customer Name" value={customerName} onChange={e => setCustomerName(e.target.value)} style={{ marginBottom: '10px', display: 'block' }} />
            
            <div style={{ marginBottom: '10px' }}>
                <input type="number" placeholder="Product ID" value={productId} onChange={e => setProductId(e.target.value)} />
                <input type="number" placeholder="Quantity" value={quantity} onChange={e => setQuantity(e.target.value)} />
                <button type="button" onClick={handleAddItem}>Add to Bill</button>
            </div>

            <h4>බිලට එකතු කල බඩු ලැයිස්තුව:</h4>
            <ul>
                {invoiceItems.map((item, index) => (
                    <li key={index}>Product ID: {item.productId} | Qty: {item.quantity}</li>
                ))}
            </ul>

            <button onClick={handleGenerateInvoice} style={{ background: 'green', color: 'white', padding: '10px 20px', cursor: 'pointer' }}>
                Generate Invoice & Update Stock
            </button>
        </div>
    );
}