import { Link } from 'react-router-dom';
import { ShoppingBag, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Header = () => {
    const { cartCount } = useCart();

    return (
        <header style={{
            position: 'sticky',
            top: 0,
            zIndex: 50,
            backdropFilter: 'blur(10px)',
            backgroundColor: 'rgba(13, 17, 23, 0.8)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
        }}>
            <div className="container" style={{
                height: '80px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
            }}>
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <ShoppingBag size={28} color="hsl(var(--primary))" />
                    <span style={{ fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '-0.5px' }} className="title-gradient">
                        LuxeStore
                    </span>
                </Link>

                <Link to="/checkout" style={{ position: 'relative', padding: '0.5rem' }}>
                    <ShoppingCart size={24} color="white" />
                    {cartCount > 0 && (
                        <span style={{
                            position: 'absolute',
                            top: 0,
                            right: 0,
                            backgroundColor: 'hsl(var(--accent))',
                            color: 'white',
                            fontSize: '0.75rem',
                            fontWeight: 'bold',
                            height: '18px',
                            width: '18px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            {cartCount}
                        </span>
                    )}
                </Link>
            </div>
        </header>
    );
};

export default Header;
