import React, { useState } from "react";
import { ShoppingCart, Star } from "@mui/icons-material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import "./blog.css";

const BlogProducts = ({ products }) => {
  const [activeHearts, setActiveHearts] = useState({}); // store active per card
  const [burstHearts, setBurstHearts] = useState({}); // store burst per card

  const handleClick = (productId) => {
    // Toggle only this product's heart
    setActiveHearts((prev) => ({
      ...prev,
      [productId]: !prev[productId],
    }));

    // Generate hearts for this card
    const hearts = Array.from({ length: 5 }, (_, i) => ({
      id: Date.now() + i,
      x: `${Math.random() * 60 - 30}px`,
      y: `${-Math.random() * 60}px`,
    }));

    setBurstHearts((prev) => ({
      ...prev,
      [productId]: hearts,
    }));

    // Remove animation after 600ms
    setTimeout(() => {
      setBurstHearts((prev) => ({
        ...prev,
        [productId]: [],
      }));
    }, 600);
  };

  return (
    <div className="blog-products-grid">
      {products.map((product) => (
        <div key={product.id} className="blog-product-card">
          <div className="blog-product-image">
            {product.discount && (
              <span className="blog-discount-badge">-{product.discount}%</span>
            )}
            <img src={product.img} alt={product.title} />

            <div
              className={`blog-wishlist-icon ${
                activeHearts[product.id] ? "active" : ""
              }`}
              title="Add to wishlist"
              onClick={() => handleClick(product.id)}
            >
              <FavoriteBorderIcon
                style={{
                  fill: activeHearts[product.id] ? "#e63946" : "#999",
                }}
              />
              {/* Burst Hearts */}
              <div className="heart-burst">
                {burstHearts[product.id]?.map((h) => (
                  <span
                    key={h.id}
                    style={{ "--x": h.x, "--y": h.y }}
                  ></span>
                ))}
              </div>
            </div>

            <div className="blog-add-to-cart">
              <ShoppingCart /> Add to Cart
            </div>
          </div>

          <div className="blog-product-details">
            <h4 className="blog-product-title">{product.title}</h4>
            <p className="blog-product-price">
              ${product.price}{" "}
              {product.oldPrice && (
                <span className="blog-old-price">${product.oldPrice}</span>
              )}
            </p>
            {product.description && (
              <p className="blog-product-desc">{product.description}</p>
            )}

            {product.rating && (
              <div className="blog-product-rating">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    style={{
                      color: i < product.rating ? "#FFD700" : "#ccc",
                      fontSize: "1.1rem",
                    }}
                  />
                ))}
                <span className="blog-rating-count">
                  ({product.ratingCount})
                </span>
              </div>
            )}

            <button className="blog-view-details-btn">View Details</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BlogProducts;
