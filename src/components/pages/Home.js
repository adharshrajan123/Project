import React from "react";
import { Link } from "react-router-dom";
import "../../index.css";

export default function Home() {
  return (
    <div className="home-page">
      <div className="overlay">
      
        <div className="hero">
          <h1>🌱 Detect Plant Diseases with AI</h1>
          <p>Upload an image and get instant analysis for plant diseases.</p>
          <Link to="/login" className="get-started-btn">
            Get Started
          </Link>
        </div>

        
        <div className="about-container">
          <h2>About Our System</h2>
          <p>
            Our AI-powered plant disease detection system helps farmers and gardeners
            identify plant diseases early, enabling them to take timely preventive measures.
          </p>
        </div>

        
        <div className="features">
          <div className="feature-card">
            <h3>AI Detection</h3>
            <p>Analyze plant images with high accuracy.</p>
          </div>
          <div className="feature-card">
            <h3>Remedies & Suggestions</h3>
            <p>Get expert-approved solutions for detected diseases.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
