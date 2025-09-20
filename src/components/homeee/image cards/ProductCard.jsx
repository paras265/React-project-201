import React, { useState, useEffect } from "react";
import "./productCard.css";
import { FaShoppingCart, FaHeart, FaEye, FaBalanceScale, FaThumbtack } from 'react-icons/fa';

const ProductCard = ({ image, hoverImage, title, price, colors }) => {
  const [isHovered, setIsHovered] = useState(false);
   const [animateCart, setAnimateCart] = useState(false);

     const handleAddToCart = () => {
    setAnimateCart(true);
    setTimeout(() => setAnimateCart(false), 600);
  };


  return (
    <div
      className={`product-card luxury-card ${animateCart ? "cart-pop" : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="product-image-container">
        <img
          src={isHovered ? hoverImage : image}
          alt={title}
          className="product-image"
        />
        {/* <button className="add-to-cart-btn">
           <FaShoppingCart style={{ marginRight: "8px" }} />
          Add to Cart
          </button> */}
           <div className="black-overlay"></div>
            {isHovered && (
          <div className="product-actions">
            <button className="action-btn" onClick={handleAddToCart}><FaShoppingCart /></button>
            <button className="action-btn"><FaHeart /></button>
            <button className="action-btn"><FaEye /></button>
            <button className="action-btn"><FaBalanceScale /></button>
            <button className="action-btn"><FaThumbtack /></button>
          </div>
        )}
      </div>

       <div className="product-info">
        <h4>{title}</h4>
        <p className="price">${price.toFixed(2)}</p>
        <div className="color-options">
          {colors.slice(0, 3).map((color, index) => (
            <span
              key={index}
              className="color-dot"
              style={{ backgroundColor: color }}
            ></span>
          ))}
          {colors.length > 3 && (
            <span className="more-colors">+{colors.length - 3}</span>
          )}
        </div>
      </div>

    </div>
  );
};

export default ProductCard;
