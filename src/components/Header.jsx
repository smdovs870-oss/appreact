import React from "react";
import "../App.css";

function Header() {
  return (
    <>
      <input type="checkbox" id="menu-toggle-checkbox" role="button" aria-controls="overlayMenu" aria-expanded="false" aria-label="Toggle Navigation"/>
      <header className="header">
        <a href="#" className="logo">FOODY</a>
        <label htmlFor="menu-toggle-checkbox" className="menu-toggle-label">
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </label>
      </header>
    </>
  );
}

export default Header;
