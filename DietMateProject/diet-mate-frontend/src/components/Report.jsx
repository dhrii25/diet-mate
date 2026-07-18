import React, { useState, useEffect } from 'react';

const API_BASE_URL = 'http://localhost:5000';

const Report = () => {
    const [reportData, setReportData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // --- Utility Function to get Auth Headers ---
    const getAuthHeaders = () => {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        return {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${userInfo?.token}`,
        };
    };

    // --- Fetch Progress Report Data ---
    useEffect(() => {
        const fetchReport = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/api/report/progress`, {
                    headers: getAuthHeaders(),
                });

                if (!response.ok) {
                    throw new Error('Failed to fetch report. Unauthorized or server error.');
                }
                const data = await response.json();
                setReportData(data);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };
        fetchReport();
    }, []);

    if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Generating Report...</div>;
    if (error) return <div style={{ color: 'red', textAlign: 'center', padding: '50px' }}>Error: {error}</div>;

    // Calculate maximum calories for scaling the bar chart heights
    const maxCalories = reportData.length > 0
        ? Math.max(...reportData.map(d => d.totalCalories))
        : 1;

    return (
        <div style={{ maxWidth: '900px', margin: '40px auto', padding: '30px', backgroundColor: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
            <h2 style={{ color: '#007bff', textAlign: 'center' }}>Last 7 Days Calorie Progress</h2>
            <p style={{ textAlign: 'center', color: '#666', marginBottom: '40px' }}>Total calories logged per day from your meal entries.</p>

            {reportData.length === 0 ? (
                <p style={{ textAlign: 'center', fontSize: '1.2em', color: '#dc3545' }}>No meal data logged for the last 7 days.</p>
            ) : (
                <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end', height: '300px', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
                    {reportData.map((dayData) => {
                        const date = new Date(dayData._id);
                        const dayLabel = date.toLocaleDateString('en-IN', { weekday: 'short' });
                        const barHeight = (dayData.totalCalories / maxCalories) * 100;

                        return (
                            <div key={dayData._id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '10%', height: '100%' }}>
                                <div style={{ fontWeight: 'bold', marginBottom: '5px', color: '#333' }}>{dayData.totalCalories.toFixed(0)}</div>

                                {/* Bar Chart Bar */}
                                <div
                                    style={{
                                        width: '60%',
                                        height: `${barHeight}%`,
                                        backgroundColor: '#20c997',
                                        borderRadius: '5px 5px 0 0',
                                        transition: 'height 0.5s'
                                    }}
                                ></div>

                                <div style={{ marginTop: '5px', fontSize: '0.9em', color: '#555' }}>{dayLabel}</div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};
export default Report;