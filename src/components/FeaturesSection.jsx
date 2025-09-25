import React from "react";
import "../App.css";

function FeaturesSection() {
  return (
    <section className="features-section">
      <div className="container">
        <div className="feature-block">
          <div className="icon-circle"><i className="fas fa-utensils"></i></div>
          <h3>Enjoy Eating</h3>
          <p>A small river named Duden flows by their place.</p>
        </div>
        <div className="feature-block">
          <div className="icon-circle"><i className="fas fa-fish"></i></div>
          <h3>Fresh Sea Foods</h3>
          <p>A small river named Duden flows by their place.</p>
        </div>
        <div className="feature-block">
          <div className="icon-circle"><i className="fas fa-mug-hot"></i></div>
          <h3>Cup of Coffees</h3>
          <p>A small river named Duden flows by their place.</p>
        </div>
        <div className="feature-block">
          <div className="icon-circle"><i className="fas fa-bone"></i></div>
          <h3>Meat Eaters</h3>
          <p>A small river named Duden flows by their place.</p>
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
