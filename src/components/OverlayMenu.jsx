import React from "react";
import "../App.css";

function OverlayMenu() {
  return (
    <nav className="overlay-menu" id="overlayMenu">
      <ul>
        <li className="active-link"><a href="#">Home</a></li>
        <li><a href="#">Recipes</a></li>
        <li className="has-submenu">
          <a href="#">Services <i className="fas fa-caret-down"></i></a>
          <ul className="submenu">
            <li><a href="#">Catering</a></li>
            <li><a href="#">Events</a></li>
          </ul>
        </li>
        <li><a href="#">About</a></li>
        <li><a href="#">News</a></li>
      </ul>
      <a href="#" className="contact-button">CONTACT US</a>
    </nav>
  );
}

export default OverlayMenu;
