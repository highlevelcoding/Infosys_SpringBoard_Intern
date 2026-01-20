import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import Navbar from '../components/Navbar';

ChartJS.register(ArcElement, Tooltip, Legend);

const ResultPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const data = location.state?.result;

    if (!data) return (
        <div><Navbar /><div className="container text-center mt-5"><h3>No data found. Please calculate first.</h3></div></div>
    );

    const { totalEmission, transportEmission, foodEmission, energyEmission } = data.carbonLog;

    // Chart Configuration
    const chartData = {
        labels: ['Transport', 'Food', 'Energy'],
        datasets: [{
            data: [transportEmission, foodEmission, energyEmission],
            backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
            hoverOffset: 4
        }],
    };

    // Alert Logic
    const getAlertStatus = () => {
        if (totalEmission < 150) {
            return {
                color: "alert-success",
                icon: "bi-shield-check",
                title: "Excellent! You are in the Safe Zone.",
                message: "Your footprint is well below average. Keep up the great work!"
            };
        } else if (totalEmission < 400) {
            return {
                color: "alert-warning",
                icon: "bi-exclamation-triangle",
                title: "Moderate Emission Levels.",
                message: "You are doing okay, but there is room for improvement. Check the tips below."
            };
        } else {
            return {
                color: "alert-danger",
                icon: "bi-radioactive",
                title: "CRITICAL ALERT: High Emissions Detected!",
                message: "Your carbon footprint is significantly higher than the global average. Immediate action is recommended."
            };
        }
    };

    const alertInfo = getAlertStatus();

    return (
        <div>
            <Navbar />
            <div className="container mt-4">
                <h2 className="text-center mb-4 fw-bold">📊 Analysis Results</h2>
                
                {/* 1. SMART ALERT BOX */}
                <div className={`alert ${alertInfo.color} d-flex align-items-center shadow-sm`} role="alert">
                    <i className={`bi ${alertInfo.icon} fs-1 me-3`}></i>
                    <div>
                        <h4 className="alert-heading fw-bold mb-1">{alertInfo.title}</h4>
                        <p className="mb-0">{alertInfo.message}</p>
                    </div>
                </div>

                <div className="row align-items-center mt-5">
                    {/* Left Column: Chart */}
                    <div className="col-md-6 mb-4 d-flex justify-content-center">
                        <div style={{ maxWidth: '350px' }}>
                            <Pie data={chartData} />
                        </div>
                    </div>

                    {/* Right Column: Stats & Advice */}
                    <div className="col-md-6">
                        <div className="card text-center mb-4 shadow border-0">
                            <div className="card-body">
                                <h6 className="text-muted text-uppercase">Total Monthly Emissions</h6>
                                <h1 className={`display-3 fw-bold ${totalEmission > 400 ? 'text-danger' : 'text-dark'}`}>
                                    {totalEmission} <span className="fs-4 text-muted">kg CO2</span>
                                </h1>
                            </div>
                        </div>

                        {/* AI Recommendations List */}
                        <div className="card shadow-sm border-0">
                            <div className="card-header bg-dark text-white">
                                <i className="bi bi-lightbulb-fill text-warning me-2"></i> 
                                AI-Driven Recommendations
                            </div>
                            <ul className="list-group list-group-flush">
                                {data.recommendations.map((tip, index) => (
                                    <li key={index} className="list-group-item d-flex align-items-start">
                                        <i className="bi bi-check-circle-fill text-success me-2 mt-1"></i>
                                        {tip}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="text-center mt-5 mb-5">
                    <button onClick={() => navigate('/survey')} className="btn btn-primary btn-lg px-5 me-3 rounded-pill">
                        Recalculate
                    </button>
                    <button onClick={() => navigate('/goals')} className="btn btn-outline-dark btn-lg px-5 rounded-pill">
                        Set a Reduction Goal
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ResultPage;