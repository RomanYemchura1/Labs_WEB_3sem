import React, { useState, useEffect } from 'react';
import { fetchVehicles } from '../api/api';
import { products } from '../data/products';
import Header from '../components/Header';
import Footer from '../components/Footer';
import VehicleCard from '../components/VehicleCard';
import PrimaryButton from '../components/ui/PrimaryButton';
import Spinner from '../components/Spinner';
import './CatalogPage.css';

function CatalogPage() {
    const [vehicles, setVehicles] = useState([]);
    const [allVehicles, setAllVehicles] = useState([]);
    const [filteredVehicles, setFilteredVehicles] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSearching, setIsSearching] = useState(false);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('default');
    const [sortByName, setSortByName] = useState('default');
    const [categoryFilter, setCategoryFilter] = useState('all');

    useEffect(() => {
        const loadData = async () => {
            setIsLoading(true);
            setError(null);
            
            try {
                try {
                    const data = await fetchVehicles({});
                    setAllVehicles(data);
                    setFilteredVehicles(data);
                    setVehicles(data);
                } catch (apiError) {
                    console.log('API unavailable, using local data');
                    setAllVehicles(products);
                    setFilteredVehicles(products);
                    setVehicles(products);
                }
            } catch (err) {
                setError('Failed to load vehicles. Please try again later.');
                console.error('Error loading vehicles:', err);
            } finally {
                setIsLoading(false);
            }
        };
        
        loadData();
    }, []);

    useEffect(() => {
        if (allVehicles.length === 0) return;

        let result = [...allVehicles];

        if (searchTerm.trim()) {
            const searchLower = searchTerm.toLowerCase();
            result = result.filter(vehicle => 
                vehicle && vehicle.car && vehicle.car.toLowerCase().startsWith(searchLower)
            );
        }

        if (sortByName === 'name-a-z') {
            result.sort((a, b) => (a.car || '').localeCompare(b.car || ''));
        } else if (sortByName === 'name-z-a') {
            result.sort((a, b) => (b.car || '').localeCompare(a.car || ''));
        }

        if (sortBy === 'price-low-high') {
            result.sort((a, b) => (a.price || 0) - (b.price || 0));
        } else if (sortBy === 'price-high-low') {
            result.sort((a, b) => (b.price || 0) - (a.price || 0));
        } else if (sortBy === 'year-newest') {
            result.sort((a, b) => (b.year || 0) - (a.year || 0));
        } else if (sortBy === 'year-oldest') {
            result.sort((a, b) => (a.year || 0) - (b.year || 0));
        } else if (sortBy === 'capacity-low-high') {
            result.sort((a, b) => (a.capacity || 0) - (b.capacity || 0));
        } else if (sortBy === 'capacity-high-low') {
            result.sort((a, b) => (b.capacity || 0) - (a.capacity || 0));
        }

        setFilteredVehicles(result);
    }, [searchTerm, sortBy, sortByName, allVehicles]);

    const loadVehicles = async (filters = {}) => {
        setIsLoading(true);
        setError(null);
        
        try {
            const data = await fetchVehicles(filters);
            setVehicles(data);
        } catch (err) {
            setError('Failed to load vehicles. Please try again later.');
            console.error('Error loading vehicles:', err);
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return <Spinner text="Loading vehicles..." />;
    }

    if (error) {
        return (
            <>
                <Header />
                <div className="catalog-page">
                    <div className="catalog-page-container">
                        <div className="error-message">
                            <h2>⚠️ {error}</h2>
                            <PrimaryButton onClick={() => loadVehicles()}>Try Again</PrimaryButton>
                        </div>
                    </div>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Header />
            
            <main className="catalog-page">
                <div className="catalog-page-container">
                    <div className="catalog-header">
                        <h1>Our Fleet</h1>
                        <p>Browse our complete collection of vehicles available for rent</p>
                    </div>

                    <div className="filters-section">
                        <div className="search-group">
                            <input 
                                type="text" 
                                className="search-input" 
                                placeholder="Search by vehicle name (M, C, B...)..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        
                        <div className="filter-group">
                            <select 
                                className="filter-select"
                                value={sortByName}
                                onChange={(e) => setSortByName(e.target.value)}
                            >
                                <option value="default">Sort by Name</option>
                                <option value="name-a-z">Name: A to Z</option>
                                <option value="name-z-a">Name: Z to A</option>
                            </select>
                        </div>
                        
                        <div className="filter-group">
                            <select 
                                className="filter-select"
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                            >
                                <option value="default">Sort by Other</option>
                                <option value="price-low-high">Price: Low to High</option>
                                <option value="price-high-low">Price: High to Low</option>
                                <option value="year-newest">Year: Newest First</option>
                                <option value="year-oldest">Year: Oldest First</option>
                                <option value="capacity-low-high">Capacity: Low to High</option>
                                <option value="capacity-high-low">Capacity: High to Low</option>
                            </select>
                        </div>
                    </div>
                    
                    <div className="catalog-grid">
                        {filteredVehicles.length > 0 ? (
                            filteredVehicles.map((vehicle) => (
                                <VehicleCard key={vehicle.id} vehicle={vehicle} />
                            ))
                        ) : (
                            <div className="no-results">
                                <h3>Машини не знайдено</h3>
                                <p>Спробуйте змінити критерії пошуку</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>
            
            <Footer />
        </>
    );
}

export default CatalogPage;
