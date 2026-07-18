import React, { useState, useEffect } from 'react';

const API_BASE_URL = 'http://localhost:5000';

const LogMeal = () => {
    const [menu, setMenu] = useState([]); // Full cafeteria menu
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedItem, setSelectedItem] = useState(null);
    const [servingSize, setServingSize] = useState(1);
    const [logMessage, setLogMessage] = useState('');
    const [mealType, setMealType] = useState('Lunch'); // State for meal type

    // --- Utility Function to get Auth Headers ---
    const getAuthHeaders = () => {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        return {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${userInfo?.token}`,
        };
    };

    // --- 1. Fetch Cafeteria Menu on Load (Public API Call) ---
    useEffect(() => {
        const fetchMenu = async () => {
            try {
                // Fetching the menu is public (no headers sent)
                const response = await fetch(`${API_BASE_URL}/api/food`);

                if (!response.ok) {
                    throw new Error('Failed to fetch menu data. Server error.');
                }
                const data = await response.json();
                setMenu(data);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };
        fetchMenu();
    }, []);

    // --- 2. Meal Logging Submission (Protected API Call) ---
    const handleLogMeal = async () => {
        if (!selectedItem || servingSize <= 0 || !mealType) {
            setLogMessage('Please select a food item, serving size, and meal type.');
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/api/log/meal`, {
                method: 'POST',
                // ONLY send headers for the protected POST route
                headers: getAuthHeaders(),
                body: JSON.stringify({
                    foodItemId: selectedItem._id,
                    servingSize: servingSize, // Sending servingSize
                    mealType: mealType // Sending the required mealType
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Logging failed.');
            }

            // Success feedback
            setLogMessage(`✅ Logged ${selectedItem.name}! Check report page for progress.`);
            setSelectedItem(null); // Clear selection after successful log

        } catch (err) {
            setLogMessage(`❌ Error: ${err.message}`);
        }
    };

    // Filter menu based on search term
    const filteredMenu = menu.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Loading Menu...</div>;
    if (error) return <div style={{ color: 'red', textAlign: 'center', padding: '50px' }}>Error: {error}</div>;

    return (
        <div style={{ maxWidth: '800px', margin: '40px auto', padding: '20px', backgroundColor: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)' }}>
            <h2 style={{ color: '#28a745' }}>Log Today's Meal</h2>
            <p style={{ marginBottom: '20px', color: '#666' }}>Find your meal below and click "Select" to log your portion size.</p>

            {/* Manual Entry/Search Input */}
            <input
                type="text"
                placeholder="Search food name (e.g., Masala Dosa)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', marginBottom: '20px' }}
            />

            {/* Display Selected Item for Confirmation */}
            {selectedItem && (
                <div style={{ border: '2px solid #007bff', padding: '15px', borderRadius: '8px', marginBottom: '20px', backgroundColor: '#e0f7fa' }}>
                    <h4 style={{ margin: '0 0 10px 0' }}>Selected: {selectedItem.name} ({selectedItem.calories} Kcal)</h4>

                    <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '15px' }}>

                        {/* Meal Type Selection */}
                        <div>
                            <label style={{ display: 'block', marginBottom: '5px' }}>Meal Type:</label>
                            <select
                                value={mealType}
                                onChange={(e) => setMealType(e.target.value)}
                                style={{ padding: '8px', borderRadius: '5px', border: '1px solid #ccc' }}
                            >
                                <option value="Breakfast">Breakfast</option>
                                <option value="Lunch">Lunch</option>
                                <option value="Dinner">Dinner</option>
                                <option value="Snack">Snack</option>
                            </select>
                        </div>

                        {/* Serving Size Input */}
                        <div>
                            <label style={{ display: 'block', marginBottom: '5px' }}>Serving Size (1 = Standard):</label>
                            <input
                                type="number"
                                value={servingSize}
                                onChange={(e) => setServingSize(Math.max(0.1, parseFloat(e.target.value) || 0.1))}
                                min="0.1"
                                step="0.1"
                                style={{ width: '100px', padding: '8px', borderRadius: '5px', border: '1px solid #ccc' }}
                            />
                        </div>
                    </div>

                    <button
                        onClick={handleLogMeal}
                        style={{ marginLeft: '20px', padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
                    >
                        SUBMIT {/* <--- CHANGED TEXT HERE */}
                    </button>
                    <button
                        onClick={() => setSelectedItem(null)}
                        style={{ marginLeft: '10px', padding: '10px 20px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
                    >
                        Cancel
                    </button>
                </div>
            )}

            {/* Logging Message Display */}
            {logMessage && (
                <p style={{ padding: '10px', borderRadius: '5px', backgroundColor: logMessage.startsWith('✅') ? '#d4edda' : '#f8d7da', color: logMessage.startsWith('✅') ? '#155724' : '#721c24', textAlign: 'center', marginBottom: '20px' }}>
                    {logMessage}
                </p>
            )}

            {/* List of Search Results */}
            <div style={{ maxHeight: '300px', overflowY: 'auto', border: '1px solid #eee', padding: '10px' }}>
                {filteredMenu.map(item => (
                    <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', borderBottom: '1px solid #f8f8f8' }}>
                        <div>
                            <strong>{item.name}</strong> ({item.category})
                            <span style={{ marginLeft: '10px', color: '#28a745' }}>{item.calories} Kcal</span>
                        </div>
                        <button
                            onClick={() => setSelectedItem(item)}
                            disabled={selectedItem && selectedItem._id === item._id}
                            style={{ padding: '5px 10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
                        >
                            {selectedItem && selectedItem._id === item._id ? 'Selected' : 'Select'}
                        </button>
                    </div>
                ))}
            </div>

        </div>
    );
};
export default LogMeal;