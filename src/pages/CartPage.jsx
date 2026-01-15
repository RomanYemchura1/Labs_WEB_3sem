import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { increaseQuantity, decreaseQuantity, removeFromCart, clearCart } from '../redux/actions';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './CartPage.css';

function CartPage() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    const cartItems = useSelector(state => state.items);
    const totalQuantity = useSelector(state => state.totalQuantity);
    const totalPrice = useSelector(state => state.totalPrice);

    const handleIncrease = (itemId) => {
        dispatch(increaseQuantity(itemId));
    };

    const handleDecrease = (itemId) => {
        dispatch(decreaseQuantity(itemId));
    };

    const handleRemove = (itemId) => {
        dispatch(removeFromCart(itemId));
    };

    const handleClearCart = () => {
        if (window.confirm('Are you sure you want to clear the cart?')) {
            dispatch(clearCart());
        }
    };

    if (cartItems.length === 0) {
        return (
            <>
                <Header />
                <div className="cart-page">
                    <div className="cart-container">
                        <div className="empty-cart">
                            <h1>🛒 Your Cart is Empty</h1>
                            <p>Add some vehicles to get started!</p>
                            <button className="continue-shopping" onClick={() => navigate('/catalog')}>
                                Continue Shopping
                            </button>
                        </div>
                    </div>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Header />
            <div className="cart-page">
                <div className="cart-container">
                    <div className="cart-header">
                        <h1>Shopping Cart</h1>
                        <button className="clear-cart-btn" onClick={handleClearCart}>
                            Clear Cart
                        </button>
                    </div>

                    <div className="cart-content">
                        <div className="cart-items">
                            {cartItems.map((item) => {
                                const itemKey = item.uniqueId || item.id;
                                return (
                                    <div key={itemKey} className="cart-item">
                                        <div className="cart-item-image">
                                            <img 
                                                src={`/images/truck${(parseInt(item.id.replace(/\D/g, ''), 36) % 10) + 1}.jpg`}
                                                alt={item.car}
                                                onError={(e) => {
                                                    e.target.style.display = 'none';
                                                }}
                                            />
                                        </div>

                                        <div className="cart-item-details">
                                            <h3 className="cart-item-name">{item.car}</h3>
                                            <p className="cart-item-category">{item.category}</p>
                                            {item.selectedColor && (
                                                <p className="cart-item-color">
                                                    <span className="color-indicator" style={{ backgroundColor: item.selectedColor.toLowerCase() }}></span>
                                                    Color: <strong>{item.selectedColor}</strong>
                                                </p>
                                            )}
                                            <p className="cart-item-specs">
                                                Year: {item.year} | Capacity: {item.capacity.toLocaleString()} kg
                                            </p>
                                        </div>

                                        <div className="cart-item-price">
                                            <span className="price-label">Price:</span>
                                            <span className="price-value">${item.price}</span>
                                        </div>

                                        <div className="cart-item-quantity">
                                            <button 
                                                className="quantity-btn decrease"
                                                onClick={() => handleDecrease(itemKey)}
                                            >
                                                -
                                            </button>
                                            <span className="quantity-value">{item.quantity}</span>
                                            <button 
                                                className="quantity-btn increase"
                                                onClick={() => handleIncrease(itemKey)}
                                            >
                                                +
                                            </button>
                                        </div>

                                        <div className="cart-item-total">
                                            <span className="total-label">Total:</span>
                                            <span className="total-value">${item.price * item.quantity}</span>
                                        </div>

                                        <button 
                                            className="remove-btn"
                                            onClick={() => handleRemove(itemKey)}
                                            title="Remove from cart"
                                        >
                                            ×
                                        </button>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="cart-summary">
                            <h2>Order Summary</h2>
                            
                            <div className="summary-row">
                                <span>Total Items:</span>
                                <span>{totalQuantity}</span>
                            </div>

                            <div className="summary-row">
                                <span>Subtotal:</span>
                                <span>${totalPrice}</span>
                            </div>

                            <div className="summary-row">
                                <span>Tax (10%):</span>
                                <span>${(totalPrice * 0.1).toFixed(2)}</span>
                            </div>

                            <div className="summary-divider"></div>

                            <div className="summary-row total">
                                <span>Total:</span>
                                <span>${(totalPrice * 1.1).toFixed(2)}</span>
                            </div>

                            <button className="checkout-btn" onClick={() => navigate('/checkout11')}>Proceed to Checkout</button>
                            <button className="continue-btn" onClick={() => navigate('/catalog')}>
                                Continue Shopping
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default CartPage;
