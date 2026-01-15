import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/actions';
import { fetchVehicleById } from '../api/api';
import { products } from '../data/products';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Spinner from '../components/Spinner';
import './ItemPage.css';

function ItemPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const [item, setItem] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [addedToCart, setAddedToCart] = useState(false);
  const [selectedColor, setSelectedColor] = useState('');

  useEffect(() => {
    loadVehicle();
  }, [id]);

  const loadVehicle = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      try {
        const data = await fetchVehicleById(id);
        setItem(data);
        if (data.availableColors && data.availableColors.length > 0) {
          setSelectedColor(data.availableColors[0]);
        } else {
          setSelectedColor('Red');
        }
      } catch (apiError) {
        console.log('Using local data for:', id);
        const localData = products.find(product => product.id === id);
        console.log('Local data found:', localData);
        if (localData) {
          setItem(localData);
          console.log('Available colors:', localData.availableColors);
          if (localData.availableColors && localData.availableColors.length > 0) {
            setSelectedColor(localData.availableColors[0]);
          } else {
            setSelectedColor('Red');
          }
        } else {
          throw new Error('Vehicle not found');
        }
      }
    } catch (err) {
      setError('Vehicle not found or failed to load.');
      console.error('Error loading vehicle:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToCart = () => {
    const itemWithColor = {
      ...item,
      selectedColor: selectedColor,
      uniqueId: `${item.id}-${selectedColor}`
    };
    dispatch(addToCart(itemWithColor));
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  if (isLoading) {
    return <Spinner text="Loading vehicle details..." />;
  }

  if (error || !item) {
    return (
      <>
        <Header />
        <div className="item-page-container">
          <div className="item-not-found">
            <h2>Vehicle Not Found</h2>
            <p>The vehicle you're looking for doesn't exist.</p>
            <button className="back-button" onClick={() => navigate('/catalog')}>
              Back to Catalog
            </button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="item-page-container">
        <div className="item-details">
          <button className="back-button" onClick={() => navigate('/catalog')}>
            ← Back to Catalog
          </button>
          
          <div className="item-content">
            <div className="item-image-section">
              <img 
                src={`/images/truck${parseInt(item.id.charAt(0), 36) % 10 + 1}.jpg`} 
                alt={item.car}
                className="item-image"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
            
            <div className="item-info-section">
              <div className="item-header">
                <span className="item-category">{item.category}</span>
                <h1 className="item-title">{item.car}</h1>
              </div>
              
              <div className="item-price-section">
                <div className="price-box">
                  <span className="price-label">Rental Price</span>
                  <span className="price-value">${item.price}</span>
                  <span className="price-period">per day</span>
                </div>
              </div>
              
              <div className="item-specs">
                <h3>Specifications</h3>
                <div className="specs-grid">
                  <div className="spec-item">
                    <span className="spec-label">Capacity</span>
                    <span className="spec-value">{item.capacity.toLocaleString()} kg</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Year</span>
                    <span className="spec-value">{item.year}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Number</span>
                    <span className="spec-value">{item.number}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Category</span>
                    <span className="spec-value">{item.category}</span>
                  </div>
                </div>
              </div>
              
              <div className="item-description">
                <h3>Description</h3>
                <p>{item.fullDescription}</p>
              </div>
              
              <div className="color-selection">
                <h3>Select Color</h3>
                <div className="color-options">
                  {(item.availableColors && item.availableColors.length > 0 
                    ? item.availableColors 
                    : ['Red', 'Blue', 'White', 'Black', 'Silver']
                  ).map(color => (
                    <button
                      key={color}
                      className={`color-option ${selectedColor === color ? 'selected' : ''}`}
                      onClick={() => setSelectedColor(color)}
                      style={{
                        backgroundColor: color.toLowerCase(),
                        border: selectedColor === color ? '3px solid #2563eb' : '2px solid #ddd'
                      }}
                      title={color}
                    >
                      {selectedColor === color && <span className="check-mark">✓</span>}
                    </button>
                  ))}
                </div>
                {selectedColor && (
                  <p className="selected-color-text">Selected: <strong>{selectedColor}</strong></p>
                )}
              </div>
              
              <div className="item-actions">
                <button 
                  className="rent-button" 
                  onClick={handleAddToCart}
                  style={{ backgroundColor: addedToCart ? '#10b981' : '#2563eb' }}
                >
                  {addedToCart ? '✓ Added to Cart!' : 'Add to Cart'}
                </button>
                <button className="contact-button">Contact Us</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default ItemPage;
