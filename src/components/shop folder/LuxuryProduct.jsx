import React, { useState } from "react";

import "./luxuryproduct.css";
import img1 from "./luxury assets/product-4.webp";
import img2 from "./luxury assets/product-80.webp";
import img3 from "./luxury assets/product-85.webp";
import img4 from "./luxury assets/product-88.webp";
import img5 from "./luxury assets/product-80.webp";
import img6 from "./luxury assets/product-4.webp";

import { Favorite, FavoriteBorder } from "@mui/icons-material"; // Heart icons
import IconButton from "@mui/material/IconButton";

const products = [
  { id: 1, name: "Leather Bag",  category: "BAGS",        price: 999, image: img1, createdAt: "2024-01-01", isHot: true },
  { id: 2, name: "Sunglasses",   category: "GLASSES",     price: 799, image: img2, createdAt: "2024-02-15", isHot: false },
  { id: 3, name: "Sneakers",     category: "SHOES",       price: 1199,image: img3, createdAt: "2024-03-10", isHot: true },
  { id: 4, name: "Scarf",        category: "ACCESSORIES", price: 299, image: img4, createdAt: "2024-04-01", isHot: false },
  { id: 5, name: "Denim Jacket", category: "CLOTHES",     price: 1499,image: img5, createdAt: "2024-01-28", isHot: true },
  { id: 6, name: "New Arrival",  category: "NEW IN",      price: 699, image: img6, createdAt: "2024-05-10", isHot: false },
];

const LuxuryProduct = ({ selectedCategory, cardCount, sortOption }) => {
   const [wishlist, setWishlist] = useState({}); // Store wishlist state for each product

    const toggleWishlist = (id) => {
    setWishlist((prev) => ({
        ...prev,
        [id]: !prev[id],
      }));
    };

  const filtered =
    selectedCategory === "ALL"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const sorted = [...filtered];

  if (sortOption === "Price: Low to High") {
    sorted.sort((a, b) => a.price - b.price);     
  } else if (sortOption === "Price: High to Low") {
    sorted.sort((a, b) => b.price - a.price);
  } else if (sortOption === "Newest") {
    sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else if (sortOption === "Hot Seller") {
    sorted = sorted.filter((p) => p.isHot);
  }

  return (
    <div
      className="luxury-products"
      style={{ gridTemplateColumns: `repeat(${cardCount}, 1fr)` }}
    >
      {sorted.map((product) => (
        <div key={product.id} className="product-cards">
          <div className="image-container">
          <img src={product.image} alt={product.name} />
          {/* wishlist Icon */}
          <IconButton
              className={`wishlist-btn ${wishlist[product.id] ? "active" : ""}`}
              onClick={() => toggleWishlist(product.id)}
            >
              {wishlist[product.id] ? (
                <Favorite className="wishlist-icon" />
              ) : (
                <FavoriteBorder className="wishlist-icon" />
              )}
            </IconButton>
          </div>
          <h3>{product.name}</h3>
          <p>₹{product.price}</p>
          <button>Add to Cart</button>
        </div>
      ))}
    </div>
  );
};

export default LuxuryProduct;
