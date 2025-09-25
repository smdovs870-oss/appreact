import React from "react";
import "../App.css";

function HeroSection() {
  return (
    <section className="hero-section">
      <img src="food.jpg" alt="Delicious Food spread on a table" className="hero-bg-image" />
      <div className="hero-content">
        <h1 className="animate-hero" data-text="DELICIOUS FOOD">DELICIOUS FOOD</h1>
        <p className="animate-hero">It's a welcoming environment — people come here and eat something they want.</p>
        <a href="#" className="btn-get-started animate-hero"><span>Get Started</span></a>
      </div>
      <div className="pagination-dots">
        <span className="dot active"></span>
        <span className="dot"></span>
        <span className="dot"></span>
      </div>
    </section>
  );
}

export default HeroSection;
