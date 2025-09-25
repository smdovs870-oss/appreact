import React from "react";
import "../App.css";

function MenuSection() {
  return (
    <>
      <section className="hero-5">
        <div className="hero-5-div">
          <div className="header-indicator"></div>
          <h1>SPECIAL MENU</h1>
        </div>
        <div className="menu-item">
          <div className="item-image">
            <img src="/images/TomatoSalad_6.jpg" alt="Organic Tomato Salad" />
            <div className="price-tag">$11.50</div>
          </div>
          <div className="item-description">
            ORGANIC TOMATO SALAD, GORGONZOLA CHEESE, CAPERS
          </div>
        </div>
      </section>

      <section className="hero-6">
        <div className="menu-container">
          <div className="menu-header">
            <div className="header-line"></div>
            <h1>OUR MENU</h1>
          </div>
          {[...Array(7)].map((_, i) => (
            <div className="menu-item-card" key={i}>
              <div className="item-image-wrapper">
                <img src="/images/Caesar-Salad-Fifteen-Spatulas-3-640x427.jpg" alt="Grilled Caesar salad" className="item-main-image" />
              </div>
              <h2 className="item-title">Grilled Caesar salad, shaved reggiano</h2>
              <p className="item-description">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto illo delectus...
              </p>
              <div className="item-price">$12.00</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default MenuSection;
