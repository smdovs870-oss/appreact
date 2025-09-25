import React from "react";
import "../App.css";

function RestaurantSection() {
  return (
    <section className="restaurant-section">
      <div className="title">
        <h2>The Restaurant</h2>
        <p>Far far away, behind the word mountains...</p>
      </div>
      <div className="gallery-imgs">
        {[1,2,3,4].map(i => (
          <div className="gallery-item" key={i}>
            <img src="/images/dishes_3.jpg" alt={`Delicious dish ${i}`} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default RestaurantSection;
