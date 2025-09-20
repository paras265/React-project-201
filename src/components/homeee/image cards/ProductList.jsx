import React, { useState, useMemo, useEffect } from "react";
import ProductCard from "./ProductCard";
import "./productCard.css";

// watches
import mw1 from './product-photos/mwatches1.webp';
import mw2 from './product-photos/mwatches2.webp';
import mw3 from './product-photos/mwatches3.webp';
import mw4 from './product-photos/mwatches4.webp';
import mw5 from './product-photos/mwatches5.webp';
import mw6 from './product-photos/mwatches6.webp';
import mw7 from './product-photos/mwatches7.webp';
import mw8 from './product-photos/mwatches8.webp';
import mw9 from './product-photos/mwatches9.webp';
import mw10 from './product-photos/mwatches10.webp';
import mw11 from './product-photos/mwatches11.webp';
import mw12 from './product-photos/mwatches12.webp';
import mw13 from './product-photos/mwatches13.webp';
import mw14 from './product-photos/mwatches14.webp';
import mw15 from './product-photos/mwatches15.webp';
import mw16 from './product-photos/mwatches16.webp';
import ww1 from './product-photos/wwatches1.webp';
import ww2 from './product-photos/mwatches2.webp';
import ww3 from './product-photos/mwatches3.webp';
import ww4 from './product-photos/mwatches4.webp';
import ww5 from './product-photos/mwatches5.webp';
import ww6 from './product-photos/mwatches6.webp';
import ww7 from './product-photos/mwatches7.webp';
import ww8 from './product-photos/mwatches8.webp';
import ww9 from './product-photos/mwatches9.webp';
import ww10 from './product-photos/mwatches10.webp';
import ww11 from './product-photos/mwatches11.webp';
import ww12 from './product-photos/mwatches12.webp';



// jewelery
// glasses
// makeup
// children wear
//mens fashion
// womens fashion 

// bags 
import img1 from "./product-photos/mshopping (21).webp";
import img11 from "./product-photos/mshopping (211).webp";
import img2 from "./product-photos/mshopping (222).webp";
import img22 from "./product-photos/mshopping (223).webp";
import img3 from "./product-photos/mshopping (212).webp";
import img33 from "./product-photos/mshopping (213).webp";
import img4 from "./product-photos/mshopping (214).webp";
import img44 from "./product-photos/mshopping (215).webp";
import img5 from "./product-photos/mshopping (217).webp";
import img55 from "./product-photos/mshopping (218).webp";
import img6 from "./product-photos/mshopping (220).webp";
import img66 from "./product-photos/mshopping (221).webp";
import img7 from "./product-photos/shopping (1).webp";
import img77 from "./product-photos/shopping (2).webp";
import img8 from "./product-photos/shopping (3).webp";
import img88 from "./product-photos/shopping (4).webp";
import img9 from "./product-photos/shopping (5).webp";
import img99 from "./product-photos/shopping (6).webp";
import i1 from "./product-photos/shopping (7).webp";
import i11 from "./product-photos/shopping (8).webp";
import i2 from "./product-photos/shopping (9).webp";
import i22 from "./product-photos/shopping (10).webp";
import i3 from "./product-photos/shopping (11).webp";
import i33 from "./product-photos/shopping (12).webp";
import i4 from "./product-photos/shopping (13).webp";
import i44 from "./product-photos/shopping (14).webp";
import i5 from "./product-photos/shopping (15).webp";
import i55 from "./product-photos/shopping (16).webp";
import i6 from "./product-photos/shopping (17).webp";
import i66 from "./product-photos/shopping (18).webp";
import i7 from "./product-photos/shopping (19).webp";
import i77 from "./product-photos/shopping (20).webp";

//shoes
import s1 from "./product-photos/wshoes1.webp";
import s11 from "./product-photos/wshoes2.webp";
import s2 from "./product-photos/wshoes3.webp";
import s22 from "./product-photos/wshoes4.webp";
import s3 from "./product-photos/wshoes5.webp";
import s33 from "./product-photos/wshoes6.webp";
import s4 from "./product-photos/wshoes7.webp";
import s44 from "./product-photos/wshoes8.webp";
import s5 from "./product-photos/wshoes9.webp";
import s55 from "./product-photos/wshoes10.webp";
import s6 from "./product-photos/wshoes11.webp";
import s66 from "./product-photos/wshoes12.webp";
import s7 from "./product-photos/wshoes13.webp";
import s77 from "./product-photos/wshoes14.webp";
import s8 from "./product-photos/wshoes15.webp";
import s88 from "./product-photos/wshoes16.webp";
import s9 from "./product-photos/wshoes17.webp";
import s99 from "./product-photos/wshoes18.webp";
import si1 from "./product-photos/mshoes1.webp";
import si11 from "./product-photos/mshoes2.webp";
import si2 from "./product-photos/mshoes3.webp";
import si22 from "./product-photos/mshoes4.webp";
import si3 from "./product-photos/mshoes5.webp";
import si33 from "./product-photos/mshoes6.webp";
import si4 from "./product-photos/mshoes7.webp";
import si44 from "./product-photos/mshoes8.webp";
import si5 from "./product-photos/mshoes9.webp";
import si55 from "./product-photos/mshoes10.webp";
import si6 from "./product-photos/mshoes11.webp";
import si66 from "./product-photos/mshoes12.webp";
import si7 from "./product-photos/mshoes13.webp";
import si77 from "./product-photos/mshoes14.webp";


const products = [
  //bags
  {
    id: 1,
    title: "Urban Explorer Messenger Bag",
    price: 25,
    image: img1,
    hoverImage: img11,
    category: "Best Seller",
    colors: ["#000", "#c3baba"],
  },
  {
    id: 2,
    title: "Classic Workwear Leather Tote",
    price: 20,
    image: img2,
    hoverImage: img22,
    category: "New Arrivals",
    colors: ["#000", "#f8cde1", "#fff"],
  },
  {
    id: 3,
    title: "Rugged Canvas Travel Satchel",
    price: 20,
    image: img3,
    hoverImage: img33,
    category: "Top Discount",
    colors: ["#000", "#888", "#ccc"],
  },
  {
    id: 4,
    title: "Solid Brass Buckle Backpack",
    price: 25,
    image: img4,
    hoverImage: img44,
    category: "All",
    colors: ["#000"],
  },
  {
    id: 5,
    title: "Vintage Workwear Sling Bag",
    price: 25,
    image: img5,
    hoverImage: img55,
    category: "Best Seller",
    colors: ["#000", "#c3baba"],
  },
  {
    id: 6,
    title: "Tennis Pro Duffel Bag",
    price: 20,
    image: img6,
    hoverImage: img66,
    category: "New Arrivals",
    colors: ["#000", "#f8cde1", "#fff"],
  },
  {
    id: 7,
    title: "Sugarplum Streetwear Crossbody",
    price: 20,
    image: img7,
    hoverImage: img77,
    category: "Top Discount",
    colors: ["#000", "#888", "#ccc"],
  },
  {
    id: 8,
    title: "Minimalist Solid Leather Pack",
    price: 25,
    image: img8,
    hoverImage: img88,
    category: "All",
    colors: ["#000"],
  },
  {
    id: 9,
    title: "Executive Denim Office Bag",
    price: 25,
    image: img9,
    hoverImage: img99,
    category: "Best Seller",
    colors: ["#000", "#c3baba"],
  },
  {
    id: 10,
    title: "Chic Micro Shoulder Bag",
    price: 20,
    image: i1,
    hoverImage: i11,
    category: "New Arrivals",
    colors: ["#000", "#f8cde1", "#fff"],
  },
  {
    id: 11,
    title: "Elegant Evening Clutch",
    price: 20,
    image: i2,
    hoverImage: i22,
    category: "Top Discount",
    colors: ["#000", "#888", "#ccc"],
  },
  {
    id: 12,
    title: "Solid Brass Chain Tote",
    price: 25,
    image: i3,
    hoverImage: i33,
    category: "All",
    colors: ["#000"],
  },
  {
    id: 13,
    title: "Workwear Mini Handbag",
    price: 25,
    image: i4,
    hoverImage: i44,
    category: "Best Seller",
    colors: ["#000", "#c3baba"],
  },
  {
    id: 14,
    title: "Tennis Court Style Satchel",
    price: 20,
    image: i5,
    hoverImage: i55,
    category: "New Arrivals",
    colors: ["#000", "#f8cde1", "#fff"],
  },
  {
    id: 15,
    title: "Sugarplum Glam Pouch",
    price: 20,
    image: i6,
    hoverImage: i66,
    category: "Top Discount",
    colors: ["#000", "#888", "#ccc"],
  },
  {
    id: 16,
    title: "Luxury Minimal Crossbody",
    price: 25,
    image: i7,
    hoverImage: i77,
    category: "All",
    colors: ["#000"],
  },

  // shoes
  {
    id: 17,
    title: "Urban Explorer Messenger Bag",
    price: 25,
    image: s1,
    hoverImage: s11,
    category: "Best Seller",
    colors: ["#000", "#c3baba"],
  },
  {
    id: 18,
    title: "Classic Workwear Leather Tote",
    price: 20,
    image: s2,
    hoverImage: s22,
    category: "New Arrivals",
    colors: ["#000", "#f8cde1", "#fff"],
  },
  {
    id: 19,
    title: "Rugged Canvas Travel Satchel",
    price: 20,
    image: s3,
    hoverImage: s33,
    category: "Top Discount",
    colors: ["#000", "#888", "#ccc"],
  },
  {
    id: 20,
    title: "Solid Brass Buckle Backpack",
    price: 25,
    image: s4,
    hoverImage: s44,
    category: "All",
    colors: ["#000"],
  },
  {
    id: 21,
    title: "Vintage Workwear Sling Bag",
    price: 25,
    image: s5,
    hoverImage: s55,
    category: "Best Seller",
    colors: ["#000", "#c3baba"],
  },
  {
    id: 22,
    title: "Tennis Pro Duffel Bag",
    price: 20,
    image: s6,
    hoverImage: s66,
    category: "New Arrivals",
    colors: ["#000", "#f8cde1", "#fff"],
  },
  {
    id: 23,
    title: "Sugarplum Streetwear Crossbody",
    price: 20,
    image: s7,
    hoverImage: s77,
    category: "Top Discount",
    colors: ["#000", "#888", "#ccc"],
  },
  {
    id: 24,
    title: "Minimalist Solid Leather Pack",
    price: 25,
    image: s8,
    hoverImage: s88,
    category: "All",
    colors: ["#000"],
  },
  {
    id: 25,
    title: "Executive Denim Office Bag",
    price: 25,
    image: s9,
    hoverImage: s99,
    category: "Best Seller",
    colors: ["#000", "#c3baba"],
  },
  {
    id: 26,
    title: "Chic Micro Shoulder Bag",
    price: 20,
    image: si1,
    hoverImage: si11,
    category: "New Arrivals",
    colors: ["#000", "#f8cde1", "#fff"],
  },
  {
    id: 27,
    title: "Elegant Evening Clutch",
    price: 20,
    image: si2,
    hoverImage: si22,
    category: "Top Discount",
    colors: ["#000", "#888", "#ccc"],
  },
  {
    id: 28,
    title: "Solid Brass Chain Tote",
    price: 25,
    image: si3,
    hoverImage: si33,
    category: "All",
    colors: ["#000"],
  },
  {
    id: 29,
    title: "Workwear Mini Handbag",
    price: 25,
    image: si4,
    hoverImage: si44,
    category: "Best Seller",
    colors: ["#000", "#c3baba"],
  },
  {
    id: 30,
    title: "Tennis Court Style Satchel",
    price: 20,
    image: si5,
    hoverImage: si55,
    category: "New Arrivals",
    colors: ["#000", "#f8cde1", "#fff"],
  },
  {
    id: 31,
    title: "Sugarplum Glam Pouch",
    price: 20,
    image: si6,
    hoverImage: si66,
    category: "Top Discount",
    colors: ["#000", "#888", "#ccc"],
  },
  {
    id: 32,
    title: "Luxury Minimal Crossbody",
    price: 25,
    image: si7,
    hoverImage: si77,
    category: "All",
    colors: ["#000"],
  },

  //watches
  {
    id: 33,
    title: "Urban Explorer Messenger Bag",
    price: 25,
    image: mw1,
    hoverImage: mw2,
    category: "Best Seller",
    colors: ["#000", "#c3baba"],
  },
  {
    id: 34,
    title: "Classic Workwear Leather Tote",
    price: 20,
    image: mw3,
    hoverImage: mw4,
    category: "New Arrivals",
    colors: ["#000", "#f8cde1", "#fff"],
  },
  {
    id: 35,
    title: "Rugged Canvas Travel Satchel",
    price: 20,
    image: mw5,
    hoverImage: mw6,
    category: "Top Discount",
    colors: ["#000", "#888", "#ccc"],
  },
  {
    id: 36,
    title: "Solid Brass Buckle Backpack",
    price: 25,
    image: mw7,
    hoverImage: mw8,
    category: "All",
    colors: ["#000"],
  },
  {
    id: 37,
    title: "Vintage Workwear Sling Bag",
    price: 25,
    image: mw9,
    hoverImage: mw10,
    category: "Best Seller",
    colors: ["#000", "#c3baba"],
  },
  {
    id: 38,
    title: "Tennis Pro Duffel Bag",
    price: 20,
    image: mw11,
    hoverImage: mw12,
    category: "New Arrivals",
    colors: ["#000", "#f8cde1", "#fff"],
  },
  {
    id: 39,
    title: "Sugarplum Streetwear Crossbody",
    price: 20,
    image: mw13,
    hoverImage: mw14,
    category: "Top Discount",
    colors: ["#000", "#888", "#ccc"],
  },
  {
    id: 40,
    title: "Minimalist Solid Leather Pack",
    price: 25,
    image: mw15,
    hoverImage: mw16,
    category: "All",
    colors: ["#000"],
  },
  {
    id: 41,
    title: "Executive Denim Office Bag",
    price: 25,
    image: ww1,
    hoverImage: ww2,
    category: "Best Seller",
    colors: ["#000", "#c3baba"],
  },
  {
    id: 42,
    title: "Chic Micro Shoulder Bag",
    price: 20,
    image: ww3,
    hoverImage: ww4,
    category: "New Arrivals",
    colors: ["#000", "#f8cde1", "#fff"],
  },
  {
    id: 43,
    title: "Elegant Evening Clutch",
    price: 20,
    image: ww5,
    hoverImage: ww6,
    category: "Top Discount",
    colors: ["#000", "#888", "#ccc"],
  },
  {
    id: 44,
    title: "Solid Brass Chain Tote",
    price: 25,
    image: ww7,
    hoverImage: ww8,
    category: "All",
    colors: ["#000"],
  },
  {
    id: 45,
    title: "Workwear Mini Handbag",
    price: 25,
    image: ww9,
    hoverImage: ww10,
    category: "Best Seller",
    colors: ["#000", "#c3baba"],
  },
  {
    id: 46,
    title: "Tennis Court Style Satchel",
    price: 20,
    image: ww11,
    hoverImage: ww12,
    category: "New Arrivals",
    colors: ["#000", "#f8cde1", "#fff"],
  },
  
];

const categories = ["All", "Best Seller", "New Arrivals", "Top Discount"];

// shuffle function
const shuffleArray = (array) => {
  let shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const ProductList = () => {
  const [activeCategory, setActiveCategory] = useState("All");

 

  // Memoize shuffled products so har render pe naye shuffle na ho
  const shuffledProducts = useMemo(() => shuffleArray(products), []);

  const filteredProducts =
    activeCategory === "All"
      ? shuffledProducts
      : shuffledProducts.filter((product) => product.category === activeCategory);

  return (
    <div className="gallery-container">
      <div className="filter-buttons">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

     

      <div className="product-grid">
        {filteredProducts.map((product, index) => (
          <ProductCard
            key={product.id}
            image={product.image}
            hoverImage={product.hoverImage}
            title={product.title}
            price={product.price}
            colors={product.colors}
           
          />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
