import React, { useState } from "react";
import "./product.css";

const products = [
  {
    id: 1,
    name: "AeroFlex Pro",
    price: 145,
    image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg"
  },
  {
    id: 2,
    name: "Velocity X",
    price: 175,
    image: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg"
  },
  {
    id: 3,
    name: "Urban Sprint",
    price: 130,
    image: "https://images.pexels.com/photos/19090/pexels-photo.jpg"
  },
  {
    id: 4,
    name: "Phantom Glide",
    price: 190,
    image: "https://images.pexels.com/photos/267301/pexels-photo-267301.jpeg"
  },
 
  {
    id: 6,
    name: "Blaze Court",
    price: 140,
    image: "https://images.pexels.com/photos/1456706/pexels-photo-1456706.jpeg"
  },
  {
    id: 7,
    name: "Titan Boost",
    price: 200,
    image: "https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg"
  },
  {
    id: 8,
    name: "Nova Street",
    price: 165,
    image: "https://images.pexels.com/photos/2529147/pexels-photo-2529147.jpeg"
  },
  {
    id: 9,
    name: "Blaze Runner",
    price: 150,
    image: "https://images.pexels.com/photos/1456737/pexels-photo-1456737.jpeg"
  },
  {
    id: 10,
    name: "Titan Edge",
    price: 175,
    image: "https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg"
  },
  {
    id: 12,
    name: "Sky Runner",
    price: 160,
    image: "https://images.pexels.com/photos/1456735/pexels-photo-1456735.jpeg"
  }
];

const Products = () => {
  const [visible, setVisible] = useState(4);

  const loadMore = () => {
    setVisible((prev) => prev + 4);
  };

  return (
    <section className="products-section">
      <h2 className="title">OUR TRENDY PRODUCTS</h2>

      <div className="products-container">
        {products.slice(0, visible).map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            <button className="cart-btn">Add to Cart</button>
          </div>
        ))}
      </div>

      {visible < products.length && (
        <button className="load-btn" onClick={loadMore}>
          LOAD MORE
        </button>
      )}
    </section>
  );
};

export default Products;
