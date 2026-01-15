import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import { setCart } from '../redux/actions';
import ErrorMessage11 from '../components/ErrorMessage11';
import './AuthPages.css';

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
  
  password: Yup.string()
    .min(8, 'Password must be at least 8 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain uppercase, lowercase and number')
    .required('Password is required'),
  
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Passwords must match')
    .required('Confirm password is required')
});

function SignUpPage() {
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
      console.log('Sign Up:', values);
      
      localStorage.setItem('userEmail', values.email);
      localStorage.setItem('userName', values.firstName);
      localStorage.setItem('userPassword', values.password);
      
      const userData = {
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email
      };
      localStorage.setItem('userData', JSON.stringify(userData));
      
      
      dispatch(setCart({ items: [], totalQuantity: 0, totalPrice: 0 }));
      
      setSubmitting(false);
      navigate('/');
    }, 500);
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <h1>Create Account</h1>
          <p className="auth-subtitle">Join us today</p>

          <Formik
            initialValues={{
              firstName: '',
              lastName: '',
              email: '',
              password: '',
              confirmPassword: ''
            }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ errors, touched, isSubmitting }) => (
              <Form className="auth-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName">First Name *</label>
                    <Field
                      name="firstName"
                      type="text"
                      placeholder="John"
                      className={touched.firstName && errors.firstName ? 'input-error' : ''}
                    />
                    <ErrorMessage11 error={errors.firstName} touched={touched.firstName} />
                  </div>

                  <div className="form-group">
                    <label htmlFor="lastName">Last Name *</label>
                    <Field
                      name="lastName"
                      type="text"
                      placeholder="Doe"
                      className={touched.lastName && errors.lastName ? 'input-error' : ''}
                    />
                    <ErrorMessage11 error={errors.lastName} touched={touched.lastName} />
                  </div>
                </div>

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
                    placeholder="Min 8 characters (A-Z, a-z, 0-9)"
                    className={touched.password && errors.password ? 'input-error' : ''}
                  />
                  <ErrorMessage11 error={errors.password} touched={touched.password} />
                </div>

                <div className="form-group">
                  <label htmlFor="confirmPassword">Confirm Password *</label>
                  <Field
                    name="confirmPassword"
                    type="password"
                    placeholder="Re-enter password"
                    className={touched.confirmPassword && errors.confirmPassword ? 'input-error' : ''}
                  />
                  <ErrorMessage11 error={errors.confirmPassword} touched={touched.confirmPassword} />
                </div>

                <button type="submit" className="auth-submit-btn" disabled={isSubmitting}>
                  {isSubmitting ? 'Creating account...' : 'Sign Up'}
                </button>

                <p className="auth-switch">
                  Already have an account? <Link to="/login">Sign In</Link>
                </p>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
}

export default SignUpPage;
