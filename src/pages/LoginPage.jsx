import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import { setCart } from '../redux/actions';
import ErrorMessage11 from '../components/ErrorMessage11';
import './AuthPages.css';

const validationSchema = Yup.object().shape({
  email: Yup.string()
    .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Email is incorrect')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required')
});

function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const userEmail = localStorage.getItem('userEmail');
    if (userEmail) {
      navigate('/');
    }
  }, [navigate]);

  const handleSubmit = (values, { setSubmitting }) => {
    setTimeout(() => {
      console.log('Login:', values);
      
      localStorage.setItem('userEmail', values.email);
      localStorage.setItem('userName', values.email.split('@')[0]);
      
      const userCartKey = `vehicleCart_${values.email}`;
      const savedCart = localStorage.getItem(userCartKey);
      if (savedCart) {
        dispatch(setCart(JSON.parse(savedCart)));
      } else {
        dispatch(setCart({ items: [], totalQuantity: 0, totalPrice: 0 }));
      }
      
      setSubmitting(false);
      navigate('/');
    }, 500);
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <h1>Welcome Back</h1>
          <p className="auth-subtitle">Sign in to your account</p>

          <Formik
            initialValues={{ email: '', password: '' }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ errors, touched, isSubmitting }) => (
              <Form className="auth-form">
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <Field
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    className={touched.email && errors.email ? 'input-error' : ''}
                  />
                  <ErrorMessage11 error={errors.email} touched={touched.email} />
                </div>

                <div className="form-group">
                  <label htmlFor="password">Password *</label>
                  <Field
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    className={touched.password && errors.password ? 'input-error' : ''}
                  />
                  <ErrorMessage11 error={errors.password} touched={touched.password} />
                </div>

                <button type="submit" className="auth-submit-btn" disabled={isSubmitting}>
                  {isSubmitting ? 'Signing in...' : 'Sign In'}
                </button>

                <p className="auth-switch">
                  Don't have an account? <Link to="/signup">Sign Up</Link>
                </p>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
