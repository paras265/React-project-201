import React from "react";
import './Shopping.css';
import img1 from './shopping assets/product-14_540x.webp';
import img2 from './shopping assets/product-22_540x.webp';
import img3 from './shopping assets/product-40_540x.webp';
import img4 from './shopping assets/product-76_540x.webp';



const products = [
  {
    title: "Workwear Mini Denim Skirt",
    image: img1,
  },
  {
    title: "Tennis Pro Micro Skirt",
    image: img2,
  },
  {
    title: "Sugarplum Ankle Sock",
    image: img3,
  },
  {
    title: "Solid Brass Leather Belt",
    image: img4,
  },
];

const Shopping = () => {
  return (
    <div className="product-row">
      {products.map((product, index) => (
        <div className="product-card" key={index}>
          <img src={product.image} alt={product.title} />
          <p className="product-title">{product.title}</p>
        </div>
      ))}
    </div>
  );
};

export default Shopping;
