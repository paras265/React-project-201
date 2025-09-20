import CategoryCarousel from "./categorycarousal/CategoryCarousel";
import SideBarOfLuxuryProducts from "./SideBarOfLuxuryProducts";
import "./luxuryproduct.css";
import LuxuryProduct from "./LuxuryProduct";
import React, { useState } from "react";

const ShopMain = () => {
   const [selectedCategory, setSelectedCategory] = useState("ALL");
    const [sortOption, setSortOption] = useState("Default");
  const [cardCount, setCardCount] = useState(3);

  return (
    <div>
      <CategoryCarousel onSelect={setSelectedCategory} />
      <div className="luxurypage-Container ">
        <SideBarOfLuxuryProducts
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          sortOption={sortOption}
          setSortOption={setSortOption}
          cardCount={cardCount}
          setCardCount={setCardCount}
        />
        <LuxuryProduct 
        selectedCategory={selectedCategory} 
        sortOption={sortOption}
        cardCount={cardCount}
        />
      </div>
    </div>
  );
};

export default ShopMain;
