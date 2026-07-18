// diet-mate-frontend/src/components/FoodList.jsx
import React, { useState } from 'react';

function FoodList({ items }) {
    // Defines the categories used for the filter buttons
    const categories = ['All', 'Main', 'Side', 'Dessert', 'Beverage', 'Snack'];

    // State to manage user input in the search bar
    const [searchTerm, setSearchTerm] = useState('');

    // State to track which category button is currently active
    const [activeCategory, setActiveCategory] = useState('All');

    // --- Filtering Logic ---

    // 1. Filter by Search Term (Case-insensitive)
    let filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // 2. Filter by Category (If a category button is active)
    if (activeCategory !== 'All') {
        filteredItems = filteredItems.filter(item => item.category === activeCategory);
    }

    // --- Rendering ---
    return (
        <div className="container">
            <header style={{ textAlign: 'center', marginBottom: '30px' }}>
                <h1 style={{ fontSize: '2em', color: '#343a40' }}>{`Today's Menu (${filteredItems.length} items)`}</h1>
            </header>

            {/* --- FILTER BUTTONS AND SEARCH INPUT --- */}
            <div className="filter-container">
                {/* Category Filter Buttons */}
                {categories.map(category => (
                    <button
                        key={category}
                        // Applies the 'active' class when this category is selected
                        className={`filter-button ${activeCategory === category ? 'active' : ''}`}
                        onClick={() => setActiveCategory(category)}
                    >
                        {category}
                    </button>
                ))}

                {/* Search Input */}
                <input
                    type="text"
                    placeholder="Search by name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                    style={{ marginLeft: 'auto' }}
                />
            </div>
            {/* ------------------------------------ */}

            {/* --- FOOD CARD GRID --- */}
            <div className="food-grid">
                {filteredItems.map(item => (
                    // The 'food-card' class applies the new styling
                    <div key={item._id || item.name} className="food-card">

                        {/* Item Name and Availability Status Indicator */}
                        <div className="item-name">
                            <h3 style={{ margin: 0 }}>{item.name}</h3>
                            <span
                                // Applies 'status-available' or 'status-unavailable' CSS classes
                                className={`status-indicator ${item.isAvailable ? 'status-available' : 'status-unavailable'}`}
                                title={item.isAvailable ? "Currently Available" : "Out of Stock"}
                            />
                        </div>

                        <p className="calorie-count">{item.calories} Kcal / Serving</p>

                        <p style={{ marginTop: '15px', marginBottom: '0' }}>
                            <strong>Category:</strong> {item.category}
                        </p>

                        <p style={{ marginTop: '5px', marginBottom: '0' }}>
                            {/* Allergen Tags */}
                            {item.allergens && item.allergens.length > 0 ? (
                                item.allergens.map(allergen => (
                                    <span key={allergen} className="allergen-tag">
                                        {allergen}
                                    </span>
                                ))
                            ) : (
                                <span>Allergen Free</span>
                            )}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default FoodList;