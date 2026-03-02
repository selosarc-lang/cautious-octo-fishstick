import React from "react";
import "./brandlogo.css";

const BrandLogo = () => {
  return (
    <div className="brand-logo">
      <svg
        className="logo-icon"
        viewBox="0 0 200 80"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M10 50 C 60 90, 140 20, 190 35 C 140 30, 80 60, 10 50 Z"
        />
      </svg>

      <h1 className="logo-text">SPORTIVA</h1>
    </div>
  );
};

export default BrandLogo;
