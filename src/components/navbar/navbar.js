import React from "react";
import "./navbar.css";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="logo">
        {/* Swoosh SVG */}
        <svg
          className="nike-logo"
          viewBox="0 0 100 60"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 40 C 30 60, 70 10, 95 20 C 60 5, 25 35, 5 40 Z"
            fill="black"
          />
        </svg>

        <span>NIKE</span>
      </div>

      <nav>
        <ul>
          <li>Men</li>
          <li>Women</li>
          <li>Collections</li>
          <li>Contact</li>
        </ul>
      </nav>

      <div className="icons">
        <span>🔍</span>
        <span>🛒</span>
        <span>👤</span>
      </div>
    </header>
  );
};

export default Navbar;
