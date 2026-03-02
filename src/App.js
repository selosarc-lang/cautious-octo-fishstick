import "./App.css";
import Navbar from "./components/navbar/navbar";
import Hero from "./components/hero/hero";
import Categories from "./components/categories/categories";
import Products from "./components/product/product";
import Deal from "./components/deal/deal";
import Features from "./components/features/features";
import Footer from "./components/footer/footer";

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
