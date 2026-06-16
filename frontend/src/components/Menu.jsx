import React from "react";

// 1. Corrected imports based exactly on your new folder setup
import pizzaImg from "../assets/Pizza.jpg";
import sandwichImg from "../assets/sandwich.jpg";
import coffeeImg from "../assets/coffee.jpg";
import frenchfriesImg from "../assets/Frenchfries.jpg";
import burgurImg from "../assets/Burgur.jpg"; // Matched the 'u' spelling from your sidebar
import biryaniImg from "../assets/Biryani.jpg";

function Menu({ addToCart }) {
  const items = [
    { name: "Pizza", price: 199, image: pizzaImg },
    { name: "Burger", price: 149, image: burgurImg }, 
    { name: "Sandwich", price: 99, image: sandwichImg },
    { name: "Coffee", price: 79, image: coffeeImg },
    { name: "Chicken Biryani", price: 249, image: biryaniImg }, 
    { name: "French Fries", price: 89, image: frenchfriesImg },
  ];

  return (
    <section id="menu" className="menu">
      <h2>Our Menu</h2>

      <div className="menu-container">
        {items.map((item, index) => (
          <div className="menu-card" key={index}>
            <div className="menu-image-wrapper">
              <img 
                src={item.image} 
                alt={item.name} 
                className="menu-item-image" 
                style={{ width: "100%", height: "200px", objectFit: "cover", borderRadius: "8px" }}
              />
            </div>
            
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>

            <button onClick={() => addToCart(item)}>
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Menu;  