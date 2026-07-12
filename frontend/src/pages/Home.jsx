import React from "react";
import "../styles/theme.css";

const Home = () => (
  <div className="page home">
    <section className="hero slide-up">
      <h1 className="text-gradient">Welcome to AssetFlow</h1>
      <p className="lead">Your centralized ERP platform for tracking, allocating, and maintaining physical assets and shared resources.</p>
      <a href="/about" className="btn btn-primary">Learn More</a>
    </section>

    <section className="grid-cards fade-in" style={{ animationDelay: '0.2s' }}>
      <div className="glassmorphism glass-card">
        <h3>Asset Lifecycle</h3>
        <p>Track assets from availability to allocation, maintenance, and disposal with structured workflows.</p>
      </div>
      <div className="glassmorphism glass-card">
        <h3>Resource Booking</h3>
        <p>Simplify time-slot booking of shared resources with automated overlap validation.</p>
      </div>
      <div className="glassmorphism glass-card">
        <h3>Real-time Insights</h3>
        <p>Gain visibility into asset utilization, maintenance frequency, and departmental allocations via the dashboard.</p>
      </div>
    </section>
  </div>
);

export default Home;
