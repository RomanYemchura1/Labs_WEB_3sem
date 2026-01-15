import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { clearCart } from '../redux/actions';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './SuccessPage11.css';

function SuccessPage11() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(clearCart());
    }, [dispatch]);

    return (
        <>
            <Header />
            <div className="success-page-11">
                <div className="success-card-11">
                    <div className="success-icon-11">✓</div>
                    <h1>Order Successful!</h1>
                    <p>Your order has been successfully placed.</p>
                    <div className="success-info-11">
                        <div>📧 Confirmation email sent</div>
                        <div>📦 Ships in 2-3 days</div>
                    </div>
                    <div className="success-actions-11">
                        <button onClick={() => navigate('/catalog')}>
                            Continue Shopping
                        </button>
                        <button onClick={() => navigate('/')}>
                            Go Home
                        </button>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default SuccessPage11;
