import React, { useState } from "react";
import "../styles/Menu.css"; 
import Header from "../components/Layouts/Header";

const Menu = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <div>
      <Header/>
    <div className="menu-container">
      <button className="menu-btn" onClick={toggleMenu}>
        <span className="burger-icon">Classic Burgers</span>
        <span className="burger-icon">Speciality Burger</span>
        <span className="burger-icon">Gourmet Burgers</span>
      </button>

      {menuOpen && (
        <div className="menu-dropdown">
          <ul>
            <li className="menu-category">
              <h3>Classic Burgers</h3>
              <ul>
                <li>Cheeseburger</li>
                <li>Bacon Burger</li>
                <li>Veggie Burger</li>
              </ul>
            </li>
            <li className="menu-category">
              <h3>Specialty Burgers</h3>
              <ul>
                <li>BBQ Bacon Burger</li>
                <li>Blue Cheese Burger</li>
                <li>Spicy Chicken Burger</li>
              </ul>
            </li>
            <li className="menu-category">
              <h3>Gourmet Burgers</h3>
              <ul>
                <li>Truffle Burger</li>
                <li>Brie & Bacon Burger</li>
                <li>Mushroom Swiss Burger</li>
              </ul>
            </li>
          </ul>
        </div>
      )}
    </div>
    </div>
  );
};

export default Menu;
