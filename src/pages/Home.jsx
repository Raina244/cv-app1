import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
    return (
        <div className="home-container">
            <div className="hero-section">
                <h1 className="hero-title">Build Your <span className="text-gradient">Dream CV</span></h1>
                <p className="hero-subtitle">Create professional, ATS-friendly resumes in minutes. Choose from 10+ premium templates.</p>
                <div className="hero-buttons">
                    <Link to="/register" className="btn-primary-lg">Create CV Now</Link>
                    <Link to="/login" className="btn-secondary-lg">Login</Link>
                </div>
            </div>

            <div className="features-section">
                <div className="features-grid">
                    <div className="feature-card">
                        <h3>🎨 10+ Templates</h3>
                        <p>Professional designs for every career path.</p>
                    </div>
                    <div className="feature-card">
                        <h3>⚡ Real-time Editor</h3>
                        <p>See changes instantly as you type.</p>
                    </div>
                    <div className="feature-card">
                        <h3>📄 PDF Export</h3>
                        <p>Download high-quality PDFs ready for applications.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;
