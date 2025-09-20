import React from "react";
import "./blognav.css";
import IconButton from '@mui/material/IconButton';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';

const BlogNav = ({ activeCategory, setActiveCategory, openSidebar }) => {
  const categories = ["All", "Accessories", "Bags", "Clothes", "Glasses", "New In", "Shoes"];

  return (
    <div className="blog-nav-container">
        <div className="nav-top">
      <h1 className="blog-title">Blogs</h1>

       {/* Mobile menu button (visible only on small screens via CSS) */}
        <IconButton
          className="mobile-menu-btn"
          onClick={openSidebar}
          aria-label="open sidebar"
          size="large"
        >
          < MenuOpenIcon/>
        </IconButton>
      </div>

      
      <div className="nav-scroll">
        {categories.map((cat) => (
          <div
            key={cat}
            className={`nav-item ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogNav;
