import { XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Cancel = () => {
    return (
        <div className="container" style={{
            padding: '4rem',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.5rem'
        }}>
            <XCircle size={80} color="hsl(0, 100%, 60%)" />
            <h1 style={{ fontSize: '3rem', color: 'hsl(0, 100%, 70%)' }}>Payment Failed</h1>
            <p style={{ fontSize: '1.2rem', color: 'hsl(var(--text-muted))', maxWidth: '500px' }}>
                Your payment was canceled or failed. Please try again.
            </p>
            <Link to="/checkout" className="btn-primary" style={{ marginTop: '1rem' }}>
                Return to Checkout
            </Link>
        </div>
    );
};

export default Cancel;
