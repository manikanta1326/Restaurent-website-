import React from "react";
import pizzaImg from "../assets/Pizza.jpg";
import sandwichImg from "../assets/sandwich.jpg";
import coffeeImg from "../assets/coffee.jpg";
import frenchfriesImg from "../assets/Frenchfries.jpg";
import burgurImg from "../assets/Burgur.jpg"; 
import biryaniImg from "../assets/Biryani.jpg";

function Gallery() {
  const items = [
    { name: "Pizza", price: 199, image: pizzaImg },
    { name: "Burger", price: 149, image: burgurImg }, 
    { name: "Sandwich", price: 99, image: sandwichImg },
    { name: "Coffee", price: 79, image: coffeeImg },
    { name: "Chicken Biryani", price: 249, image: biryaniImg }, 
    { name: "French Fries", price: 89, image: frenchfriesImg },
  ];

  return (
    <section id="gallery" className="gallery">
      <h2>Food Gallery</h2>

      <div className="gallery-container">
        {items.map((item, index) => (
          <div className="gallery-card" key={index}>
            {/* 1. Render the main image */}
            <img 
              src={item.image} 
              alt={item.name} 
              className="gallery-image"
            />
            
            {/* 2. An elegant text overlay that appears smoothly */}
            <div className="gallery-overlay">
              <span className="gallery-item-name">{item.name}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;