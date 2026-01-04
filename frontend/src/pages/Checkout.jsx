import { useState } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { API_URL } from '../utils/api';
import { Trash2 } from 'lucide-react';

const Checkout = () => {
    const { cart, removeFromCart, cartTotal } = useCart();
    const [formData, setFormData] = useState({
        email: '',
        name: '',
        line1: '',
        city: '',
        state: '',
        postalCode: '',
        country: 'IN'
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleCheckout = async () => {
        const { email, name, line1, city, state, postalCode, country } = formData;

        if (!email || !name || !line1 || !city || !postalCode || !country) {
            return alert('Please fill in all required fields');
        }

        setLoading(true);
        try {
            // Construct address object for backend
            const customerAddress = {
                line1,
                city,
                state,
                postal_code: postalCode,
                country
            };

            const { data } = await axios.post(`${API_URL}/create-checkout-session`, {
                cartItems: cart,
                customerEmail: email,
                customerName: name,
                customerAddress
            });

            if (data.url) {
                window.location.href = data.url;
            }
        } catch (error) {
            console.error('Checkout error:', error);
            alert('Checkout failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const inputStyle = {
        width: '100%',
        padding: '1rem',
        borderRadius: '8px',
        border: '1px solid var(--glass-border)',
        background: 'rgba(255, 255, 255, 0.05)',
        color: 'white',
        fontSize: '1rem',
        marginBottom: '1rem'
    };

    if (cart.length === 0) {
        return (
            <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Your cart is empty</h2>
                <p style={{ color: 'hsl(var(--text-muted))' }}>Go explore our collection!</p>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '2rem', maxWidth: '800px' }}>
            <h1 className="title-gradient" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Checkout</h1>

            <div className="glass-card" style={{ padding: '2rem' }}>
                <div style={{ marginBottom: '2rem' }}>
                    {cart.map((item) => (
                        <div key={item._id} style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '1rem 0',
                            borderBottom: '1px solid var(--glass-border)'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <img src={item.image} alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }} />
                                <div>
                                    <h4 style={{ fontWeight: 600 }}>{item.name}</h4>
                                    <p style={{ color: 'hsl(var(--text-muted))', fontSize: '0.9rem' }}>
                                        ${item.price} x {item.qty}
                                    </p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <span style={{ fontWeight: 'bold' }}>${(item.price * item.qty).toFixed(2)}</span>
                                <button
                                    onClick={() => removeFromCart(item._id)}
                                    style={{ color: 'hsl(var(--accent))', background: 'none' }}
                                >
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', fontSize: '1.25rem', fontWeight: 'bold' }}>
                    <span>Total</span>
                    <span>${cartTotal.toFixed(2)}</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>Customer Details</h3>

                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        style={inputStyle}
                        required
                    />

                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                        style={inputStyle}
                        required
                    />

                    <input
                        type="text"
                        name="line1"
                        placeholder="Address Line 1"
                        value={formData.line1}
                        onChange={handleChange}
                        style={inputStyle}
                        required
                    />

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <input
                            type="text"
                            name="city"
                            placeholder="City"
                            value={formData.city}
                            onChange={handleChange}
                            style={inputStyle}
                            required
                        />
                        <input
                            type="text"
                            name="state"
                            placeholder="State/Province"
                            value={formData.state}
                            onChange={handleChange}
                            style={inputStyle}
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <input
                            type="text"
                            name="postalCode"
                            placeholder="Postal Code"
                            value={formData.postalCode}
                            onChange={handleChange}
                            style={inputStyle}
                            required
                        />
                        <input
                            type="text"
                            name="country"
                            placeholder="Country Code (e.g. IN)"
                            value={formData.country}
                            onChange={handleChange}
                            style={inputStyle}
                            required
                        />
                    </div>

                    <button
                        onClick={handleCheckout}
                        className="btn-primary"
                        disabled={loading}
                        style={{ marginTop: '1rem', opacity: loading ? 0.7 : 1 }}
                    >
                        {loading ? 'Processing...' : 'Proceed to Payment (Stripe)'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
