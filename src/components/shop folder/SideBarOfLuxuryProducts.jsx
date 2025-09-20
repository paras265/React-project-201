import React, { useState } from "react";
import "./luxuryproduct.css";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

const SideBarOfLuxuryProducts = ({
  selectedCategory,
  setSelectedCategory,
  sortOption,
  setSortOption,
  cardCount,
  setCardCount,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const categories = [
    "ALL",
    "ACCESSORIES",
    "GLASSES",
    "BAGS",
    "NEW IN",
    "CLOTHES",
    "SHOES",
  ];
  const sortOptions = [
    "Default",
    "Price: Low to High",
    "Price: High to Low",
    "Newest",
    "Hot Seller",
  ];

  // Sidebar content in one place so we can reuse for Drawer + Desktop
  const SidebarContent = () => (
    <div className="sidebar-content">
      <h3>Filter by Category</h3>
      <ul className="category-list">
        {categories.map((cat) => (
          <li
            key={cat}
            className={selectedCategory === cat ? "active" : ""}
            onClick={() => {
              setSelectedCategory(cat);
              setDrawerOpen(false); // Close drawer on selection
            }}
          >
            {cat}
          </li>
        ))}
      </ul>

      <div className="sort-section">
        <h3>Sort By</h3>
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          {sortOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>

      <div className="card-buttons-section">
        <h3>Cards per Row</h3>
        <div className="card-buttons">
          {[1, 2, 3, 4].map((count) => (
            <button
              key={count}
              className={cardCount === count ? "active" : ""}
              onClick={() => {
                setCardCount(count);
                setDrawerOpen(false);
              }}
            >
              {count}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="mobile-menu-btn">
        <IconButton onClick={() => setDrawerOpen(true)}>
          <MenuIcon style={{ fontSize: 28 }} />
        </IconButton>
      </div>

      {/* Desktop Sidebar */}
      <div className="sidebar desktop-sidebar">
        <SidebarContent />
      </div>

      {/* Mobile Drawer */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <div className="drawer-header">
          <IconButton onClick={() => setDrawerOpen(false)}>
            <CloseIcon />
          </IconButton>
        </div>
        <SidebarContent />
      </Drawer>
    </>
  );
};

export default SideBarOfLuxuryProducts;
