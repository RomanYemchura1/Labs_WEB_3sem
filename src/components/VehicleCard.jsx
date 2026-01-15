import React from 'react';
import { Link } from 'react-router-dom';
import PrimaryButton from './ui/PrimaryButton';
import './VehicleCard.css';

function VehicleCard({ vehicle }) {
    const { id, car, capacity, year, number, price } = vehicle;
    
    const imageIndex = (parseInt(id.replace(/\D/g, ''), 36) % 10) + 1;

    return (
        <div className="vehicle-card">
            <div className="vehicle-image">
                <img
                    src={`/images/truck${imageIndex}.jpg`}
                    alt={car}
                    onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                    }}
                />
                <div className="vehicle-placeholder" style={{ display: 'none' }}>
                    <svg viewBox="0 0 150 120" width="80" height="60">
                        <rect width="150" height="120" fill="#d0d0d0" />
                        <path d="M 50 80 L 75 50 L 100 80 M 60 70 L 75 50 L 90 70"
                            stroke="white"
                            strokeWidth="3"
                            fill="none" />
                        <circle cx="40" cy="40" r="8" fill="white" />
                    </svg>
                </div>
            </div>

            <div className="vehicle-content">
                <h3 className="vehicle-title">{car}</h3>
                <p className="vehicle-description">
                    Reliable {car}, manufactured in {year}. This model is designed for a load capacity of up to {capacity.toLocaleString()} kg. Serial number: {number}.
                </p>

                <div className="vehicle-footer">
                    <div className="vehicle-price">
                        <span className="price-label">Price:</span>
                        <span className="price-value">${price}</span>
                    </div>
                    <Link to={`/catalog/${id}`} style={{ textDecoration: 'none' }}>
                        <PrimaryButton variant="primary">View more</PrimaryButton>
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default VehicleCard;



