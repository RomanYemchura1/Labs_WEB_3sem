import React from 'react';
import { products } from '../data/products';

function Products() {
    return (
        <section className="products-section">
            <h2>Available Cars</h2>
            <table>
                <thead>
                    <tr>
                        <th>Car</th>
                        <th>Capacity (kg)</th>
                        <th>Year</th>
                        <th>Number</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(car => (
                        <tr key={car.id}>
                            <td>{car.car}</td>
                            <td>{car.capacity}</td>
                            <td>{car.year}</td>
                            <td>{car.number}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
}

export default Products;
