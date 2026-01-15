import React from 'react';
import './Spinner.css';

const Spinner = ({ text = 'Loading...' }) => {
    return (
        <div className="spinner-overlay">
            <div className="spinner-container">
                <div className="spinner"></div>
                <p className="spinner-text">{text}</p>
            </div>
        </div>
    );
};

export default Spinner;
