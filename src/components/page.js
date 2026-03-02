import React from "react";
import "../App.css";
import Navbar from "./navbar/navbar";
import Hero from "./hero/hero";
import Categories from "./categories/categories";
import Products from "./product/product";
import Deal from "./deal/deal";
import Features from "./features/features";
import Footer from "./footer/footer";

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Categories />
      <Products />
      <Deal />
      <Features />
      <Footer />
    </div>
  );
}

export default App;
