import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import '../CatalogPreview.css';

function CatalogPreview() {
    const [visibleCount, setVisibleCount] = useState(3);

    const handleLoadMore = () => {
        setVisibleCount(prevCount => Math.min(prevCount + 3, products.length));
    };

    const previewProducts = products.slice(0, visibleCount);
    const hasMore = visibleCount < products.length;

    return (
        <section className="catalog-preview">
            <div className="catalog-container">
                <div className="catalog-grid">
                    {previewProducts.map((product, index) => (
                        <div key={product.id} className="catalog-card">
                            <div className="card-image">
                                <img 
                                    src={`/images/truck${index + 1}.jpg`}
                                    alt={product.car}
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                        e.target.nextSibling.style.display = 'block';
                                    }}
                                />
                                <svg viewBox="0 0 150 120" className="placeholder-svg" style={{display: 'none'}}>
                                    <rect width="150" height="120" fill="#d0d0d0"/>
                                    <path d="M 50 80 L 75 50 L 100 80 M 60 70 L 75 50 L 90 70" 
                                          stroke="white" 
                                          strokeWidth="3" 
                                          fill="none"/>
                                    <circle cx="40" cy="40" r="8" fill="white"/>
                                </svg>
                            </div>
                            <div className="card-content">
                                <h3 className="card-heading">{product.car}</h3>
                                <p className="card-details">
                                    Reliable {product.car}, manufactured in {product.year}. This model is designed for a load capacity of up to {product.capacity.toLocaleString()} kg. Serial number: {product.number}.
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="view-more-container">
                    <Link to="/catalog">
                        <button className="btn-view-more">
                            {hasMore ? 'Load More' : 'View Full Catalog'}
                        </button>
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default CatalogPreview;
