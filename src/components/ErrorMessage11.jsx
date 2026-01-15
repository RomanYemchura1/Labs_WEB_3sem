import React from 'react';
import './ErrorMessage11.css';

function ErrorMessage11({ error, touched }) {
    if (!touched || !error) {
        return null;
    }

    return (
        <div className="error-message-11" role="alert">
            <span className="error-icon">⚠️</span>
            <span className="error-text">{error}</span>
        </div>
    );
}

export default ErrorMessage11;
