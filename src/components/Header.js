import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../redux/actions';
import '../Header.css';

function Header() {
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const totalQuantity = useSelector(state => state.totalQuantity);
    const [userName, setUserName] = useState('');
    
    useEffect(() => {
        const name = localStorage.getItem('userName');
        if (name) setUserName(name);
    }, []);

    const handleSignOut = () => {
        // Clear user data
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userName');
        
        // Clear cart from Redux
        dispatch(clearCart());
        
        // Navigate to login
        navigate('/login');
    };
    
    return (
        <header className="header">
            <div className="header-container">
                <Link to="/" className="logo">TRAFICO.</Link>
                <nav className="nav">
                    <Link 
                        to="/" 
                        className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
                    >
                        Home
                    </Link>
                    <Link 
                        to="/catalog" 
                        className={`nav-link ${location.pathname === '/catalog' ? 'active' : ''}`}
                    >
                        Catalog
                    </Link>
                    <Link 
                        to="/cart" 
                        className={`nav-link ${location.pathname === '/cart' ? 'active' : ''}`}
                    >
                        Cart {totalQuantity > 0 && `(${totalQuantity})`}
                    </Link>
                    {userName && <span className="user-name">Hi, {userName}</span>}
                    <button className="sign-out-btn" onClick={handleSignOut}>
                        Sign Out
                    </button>
                </nav>
            </div>
        </header>
    );
}

export default Header;