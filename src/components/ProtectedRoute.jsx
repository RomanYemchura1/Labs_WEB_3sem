import React from 'react';  
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
  const userEmail = localStorage.getItem('userEmail');


  const isAuthenticated = userEmail && userEmail.trim() !== '';


  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }


  return children;
}

export default ProtectedRoute;
