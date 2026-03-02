import React from "react";
import "./categories.css";

const Categories = () => {
  return (
    <div className="categories">
      <div className="category-box">
        <h2>MEN'S COLLECTION</h2>
        <button>Shop Now</button>
      </div>

      <div className="category-box">
        <h2>WOMEN'S COLLECTION</h2>
        <button>Shop Now</button>
      </div>

      <div className="category-box">
        <h2>GIFT CARDS</h2>
        <button>Get Yours</button>
      </div>
    </div>
  );
};

export default Categories;
