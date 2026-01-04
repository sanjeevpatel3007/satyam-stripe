import { useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Success = () => {
    const { clearCart } = useCart();

    useEffect(() => {
        clearCart();
    }, []);

    return (
        <div className="container" style={{
            padding: '4rem',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.5rem'
        }}>
            <CheckCircle size={80} color="hsl(140, 100%, 50%)" />
            <h1 className="title-gradient" style={{ fontSize: '3rem' }}>Payment Successful!</h1>
            <p style={{ fontSize: '1.2rem', color: 'hsl(var(--text-muted))', maxWidth: '500px' }}>
                Thank you for your purchase. A confirmation email has been sent to your inbox.
            </p>
            <Link to="/" className="btn-primary" style={{ marginTop: '1rem' }}>
                Continue Shopping
            </Link>
        </div>
    );
};

export default Success;
