import React from "react";
import "../styles/theme.css";

const About = () => (
  <div className="page about">
    <section className="slide-up">
      <h1 className="text-gradient">About Us</h1>
      <p className="lead">
        AssetFlow is a centralized ERP platform designed to simplify and digitize how organizations track, allocate, and maintain physical assets.
      </p>
    </section>

    <section className="grid-cards fade-in" style={{ animationDelay: '0.2s' }}>
      <div className="glassmorphism glass-card">
        <h3>Our Vision</h3>
        <p>To redefine enterprise solutions by seamlessly merging robust backend capabilities with breathtaking frontend experiences.</p>
      </div>
      <div className="glassmorphism glass-card">
        <h3>The Team</h3>
        <p>A diverse group of developers, designers, and visionaries united by a passion for open-source technology and innovation.</p>
      </div>
    </section>
  </div>
);

export default About;
