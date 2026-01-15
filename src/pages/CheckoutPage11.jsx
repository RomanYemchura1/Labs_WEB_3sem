import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ErrorMessage11 from '../components/ErrorMessage11';
import './CheckoutPage11.css';

const validationSchema = Yup.object().shape({
    firstName: Yup.string()
        .min(2, 'First name must be at least 2 characters')
        .max(50, 'First name cannot exceed 50 characters')
        .matches(/^[A-Za-z\s]+$/, 'First name can only contain letters')
        .required('First name is required'),
    
    lastName: Yup.string()
        .min(2, 'Last name must be at least 2 characters')
        .max(50, 'Last name cannot exceed 50 characters')
        .matches(/^[A-Za-z\s]+$/, 'Last name can only contain letters')
        .required('Last name is required'),
    
    email: Yup.string()
        .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Email is incorrect')
        .required('Email is required'),
    
    phone: Yup.string()
        .matches(/^\d{10}$/, 'Phone must be exactly 10 digits')
        .required('Phone is required'),
    
    address: Yup.string()
        .min(10, 'Address must be at least 10 characters')
        .max(200, 'Address cannot exceed 200 characters')
        .matches(/^[0-9]+\s+[A-Za-z0-9\s,.-]+$/, 'Address must start with a number and contain valid street name')
        .required('Address is required'),
    
    city: Yup.string()
        .min(2, 'City must be at least 2 characters')
        .max(50, 'City cannot exceed 50 characters')
        .matches(/^[A-Za-z\s]+$/, 'City can only contain letters')
        .required('City is required'),
    
    postalCode: Yup.string()
        .matches(/^\d{5}$/, 'Postal code must be 5 digits')
        .required('Postal code is required'),
});

function CheckoutPage11() {
    const navigate = useNavigate();
    const cartItems = useSelector(state => state.items);
    const totalPrice = useSelector(state => state.totalPrice);

    React.useEffect(() => {
        if (cartItems.length === 0) navigate('/catalog');
    }, [cartItems, navigate]);

    const handleSubmit = (values, { setSubmitting }) => {
        setTimeout(() => {
            console.log('Order:', values);
            
            
            localStorage.setItem('userData', JSON.stringify(values));
            
            setSubmitting(false);
            navigate('/success11');
        }, 500);
    };

    const total = (totalPrice * 1.1).toFixed(2);

    const FormField = ({ name, label, type = "text", placeholder, maxLength, fullWidth }) => (
        <div className={`form-group-11 ${fullWidth ? 'full-width-11' : ''}`}>
            <label htmlFor={name}>{label} <span className="required-11">*</span></label>
            <Field name={name} type={type} placeholder={placeholder} maxLength={maxLength} />
            <ErrorMessage11 name={name} component="div" />
        </div>
    );

    return (
        <>
            <Header />
            <div className="checkout-page-11">
                <div className="checkout-container-11">
                    <h1>Checkout</h1>
                    <div className="checkout-content-11">
                        <div className="order-summary-11">
                            <h2>Order Summary</h2>
                            <div className="summary-items-11">
                                {cartItems.map(item => (
                                    <div key={item.id} className="summary-item-11">
                                        <span>{item.car}</span>
                                        <span>x{item.quantity}</span>
                                        <span>${item.price * item.quantity}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="summary-divider-11"></div>
                            <div className="summary-row-11">
                                <span>Subtotal:</span><span>${totalPrice}</span>
                            </div>
                            <div className="summary-row-11">
                                <span>Tax:</span><span>${(totalPrice * 0.1).toFixed(2)}</span>
                            </div>
                            <div className="summary-divider-11"></div>
                            <div className="summary-total-11">
                                <span>Total:</span><span>${total}</span>
                            </div>
                        </div>

                        <div className="checkout-form-container-11">
                            <h2>Shipping Information</h2>
                            <Formik
                                initialValues={{firstName: '', lastName: '', email: '', phone: '', address: '', city: '', postalCode: ''}}
                                validationSchema={validationSchema}
                                onSubmit={handleSubmit}
                            >
                                {({ errors, touched, isSubmitting, setFieldValue }) => {
                                    const fillUserData = () => {
                                        const userName = localStorage.getItem('userName') || '';
                                        const userEmail = localStorage.getItem('userEmail') || '';
                                        const savedUserData = localStorage.getItem('userData');
                                        
                                        if (savedUserData) {
                                            const userData = JSON.parse(savedUserData);
                                            setFieldValue('firstName', userData.firstName || userName);
                                            setFieldValue('lastName', userData.lastName || '');
                                            setFieldValue('email', userData.email || userEmail);
                                            setFieldValue('phone', userData.phone || '');
                                            setFieldValue('address', userData.address || '');
                                            setFieldValue('city', userData.city || '');
                                            setFieldValue('postalCode', userData.postalCode || '');
                                        } else {
                                            setFieldValue('firstName', userName);
                                            setFieldValue('email', userEmail);
                                        }
                                    };

                                    return (
                                    <Form className="checkout-form-11">
                                        <button type="button" className="btn-fill-data-11" onClick={fillUserData}>
                                            📋 Fill with my data
                                        </button>
                                        {[
                                            { name: 'firstName', label: 'First Name', placeholder: 'John' },
                                            { name: 'lastName', label: 'Last Name', placeholder: 'Doe' },
                                            { name: 'email', label: 'Email', type: 'email', placeholder: 'john@example.com' },
                                            { name: 'phone', label: 'Phone', type: 'tel', placeholder: '1234567890', maxLength: '10' },
                                            { name: 'address', label: 'Address', placeholder: '123 Main St', fullWidth: true },
                                            { name: 'city', label: 'City', placeholder: 'New York' },
                                            { name: 'postalCode', label: 'Postal Code', placeholder: '12345', maxLength: '5' }
                                        ].map(field => (
                                            <div key={field.name} className={`form-group-11 ${field.fullWidth ? 'full-width-11' : ''}`}>
                                                <label htmlFor={field.name}>{field.label} *</label>
                                                <Field
                                                    name={field.name}
                                                    type={field.type || 'text'}
                                                    placeholder={field.placeholder}
                                                    maxLength={field.maxLength}
                                                    className={touched[field.name] && errors[field.name] ? 'input-error-11' : ''}
                                                />
                                                <ErrorMessage11 error={errors[field.name]} touched={touched[field.name]} />
                                            </div>
                                        ))}
                                        
                                        <div className="form-actions-11">
                                            <button type="button" className="btn-secondary-11" onClick={() => navigate('/cart')}>
                                                Back to Cart
                                            </button>
                                            <button type="submit" className="btn-primary-11" disabled={isSubmitting}>
                                                {isSubmitting ? 'Processing...' : 'Complete Order'}
                                            </button>
                                        </div>
                                    </Form>
                                    );
                                }}
                            </Formik>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default CheckoutPage11;
