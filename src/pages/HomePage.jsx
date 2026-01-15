import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Hero from '../components/Hero';
import CatalogPreview from '../components/CatalogPreview';
import Footer from '../components/Footer';

function HomePage() {
    return (
        <>
            <Header />
            <Hero />
            <CatalogPreview />
            <Footer />
        </>
    );
}

export default HomePage;
