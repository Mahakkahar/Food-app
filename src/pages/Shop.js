import React from "react";
import "../styles/Shop.css"; // custom CSS file
import Header from "../components/Layouts/Header";

const burgers = [
  {
    id: 1,
    name: "Classic Cheeseburger",
    price: 120,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "Bacon Burger",
    price: 150,
    image: "https://images.unsplash.com/photo-1606756790138-8e57a0f9a9ee?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "Veggie Delight",
    price: 100,
    image: "https://images.unsplash.com/photo-1604908177069-dfef18e71f3e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    name: "BBQ Chicken Burger",
    price: 160,
    image: "https://images.unsplash.com/photo-1617196039897-8e2c19a8322d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    name: "Mushroom Swiss Burger",
    price: 170,
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=600&q=80",
  },
];


const Shop = () => {
  const handleAddToCart = (burger) => {
    alert(`${burger.name} added to cart! 🛒`);
  };

  return (
    <div>
        <Header/>
    <div className="shop-container">
        
      <h2 className="shop-title">🍔 Our Tasty Burgers</h2>
      <div className="shop-grid">
        {burgers.map((burger) => (
          <div key={burger.id} className="burger-card">
            <img src={burger.image} alt={burger.name} className="burger-img" />
            <h3>{burger.name}</h3>
            <p>₹{burger.price}</p>
            <button onClick={() => handleAddToCart(burger)} className="add-btn">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
};

export default Shop;
