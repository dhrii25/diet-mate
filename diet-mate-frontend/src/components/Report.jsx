import React, { useState, useEffect } from 'react';

const API_BASE_URL = 'http://localhost:5000';

const Report = () => {
    const [reportData, setReportData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const getAuthHeaders = () => {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        return {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${userInfo?.token}`,
        };
    };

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

    const maxCalories = reportData.length > 0
        ? Math.max(1800, ...reportData.map(d => d.totalCalories))
        : 1800;

    // Helper to correctly format YYYY-MM-DD string to weekday name
    const getDayLabel = (dateString) => {
        // FIX: Append "T00:00:00" to force interpretation as local time midnight
        const date = new Date(dateString + 'T00:00:00');
        if (isNaN(date.getTime())) {
            return "Error";
        }
        return date.toLocaleDateString('en-IN', { weekday: 'short' });
    };

    return (
        <div style={{ maxWidth: '900px', margin: '40px auto', padding: '30px', backgroundColor: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
            <h2 style={{ color: '#007bff', textAlign: 'center' }}>Weekly Calorie Progress</h2>
            <p style={{ textAlign: 'center', color: '#666', marginBottom: '40px' }}>Total calories logged per day (Target: ~1800 Kcal)</p>

            {reportData.length === 0 ? (
                <p style={{ textAlign: 'center', fontSize: '1.2em', color: '#dc3545' }}>No meal data logged for the last 7 days.</p>
            ) : (
                <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end', height: '300px', borderBottom: '2px solid #ccc', paddingBottom: '10px', gap: '5px' }}>
                    {reportData.map((dayData) => {
                        const barHeight = (dayData.totalCalories / maxCalories) * 90;
                        const barColor = dayData.totalCalories > 1800 ? '#dc3545' : '#20c997';

                        return (
                            <div key={dayData.date} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '12%', height: '100%', position: 'relative' }}>
                                {/* Calorie Count Label */}
                                <div style={{ fontWeight: 'bold', marginBottom: '5px', fontSize: '0.9em', color: barColor }}>
                                    {dayData.totalCalories.toFixed(0)}
                                </div>

                                {/* Bar Chart Bar */}
                                <div
                                    style={{
                                        width: '70%',
                                        height: `${barHeight}%`,
                                        backgroundColor: barColor,
                                        borderRadius: '5px 5px 0 0',
                                        transition: 'height 0.5s',
                                        minHeight: '2px'
                                    }}
                                ></div>

                                {/* Day Label - Uses fixed function */}
                                <div style={{ position: 'absolute', bottom: '-20px', fontSize: '0.85em', color: '#555' }}>
                                    {getDayLabel(dayData.date)}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};
export default Report;