import React from 'react';
import '../Hero.css';

function Hero() {
    return (
        <section className="hero">
            <div className="hero-container">
                <div className="hero-image">
                    <div className="image-placeholder">

                        <img
                            src="/images/hero-truck.jpg"
                            alt="Transport Services"
                            onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.nextSibling.style.display = 'block';
                            }}
                        />
                        <svg viewBox="0 0 200 150" className="placeholder-svg" style={{ display: 'none' }}>
                            <rect width="200" height="150" fill="#e0e0e0" />
                            <line x1="0" y1="0" x2="200" y2="150" stroke="#999" strokeWidth="2" />
                            <line x1="200" y1="0" x2="0" y2="150" stroke="#999" strokeWidth="2" />
                        </svg>
                    </div>
                </div>
                <div className="hero-content">
                    <h1 className="hero-heading">FAW</h1>
                    <p className="hero-text">
                        Reliable Van B, manufactured in 2018. This model is designed for a
                        load capacity of up to 10,000 kg. Serial number: XYZ459.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default Hero;
