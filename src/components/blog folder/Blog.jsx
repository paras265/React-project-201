import React, { useState } from 'react';
import './blog.css';
import BlogNav from './blog navbar/BlogNav';
import BlogSidebar from './BlogSidebar';
import BlogProducts from './BlogProducts';

import Drawer from '@mui/material/Drawer';
import Box from '@mui/material/Box';

import img1 from './blog assets/blog-1.webp';
import img2 from './blog assets/blog-2.webp';
import img3 from './blog assets/blog-3.webp';
import img4 from './blog assets/blog-4.webp';
import img5 from './blog assets/blog-5.webp';
import img6 from './blog assets/blog-6.webp';
import img7 from './blog assets/blog-7.webp';
import img8 from './blog assets/blog-8.webp';

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Sample product data with category field
  const products = [
    {
  id: 1,
  title: "White Oversized Shirt",
  price: 120,
  oldPrice: 150,
  discount: 20,
  rating: 4,
  ratingCount: 32,
  description: "Comfortable cotton oversized shirt for casual wear.",
  category: "Clothes",
  img: img1
},
    {
  id: 2,
  title: "Leather Bag",
  price: 320,
  oldPrice: 180,
  discount: "10%",
  rating: 4.1,
  ratingCount: 72,
  description: "Pure aligator skin leather Luxury Bag.",
  category: "Bags",
  img: img2
},
    {
  id: 3,
  title: "Stylish Glasses",
  price: 810,
  oldPrice: 1150,
  discount: "25%",
  rating: 4.2,
  ratingCount: 82,
  description: "Crystal clear glass made with very rare matereal.",
  category: "Glasses",
  img: img3
},    {
  id: 4,
  title: "White Oversized Shirt",
  price: 120,
  oldPrice: 150,
  discount: 20,
  rating: 4,
  ratingCount: 32,
  description: "Comfortable cotton oversized shirt for casual wear.",
  category: "Clothes",
  img: img4
},    {
  id: 5,
  title: "White Oversized Shirt",
  price: 120,
  oldPrice: 150,
  discount: 20,
  rating: 4,
  ratingCount: 32,
  description: "Comfortable cotton oversized shirt for casual wear.",
  category: "New In",
  img: img5
},    {
  id: 6,
  title: "White Oversized Shirt",
  price: 120,
  oldPrice: 150,
  discount: 20,
  rating: 4,
  ratingCount: 32,
  description: "Comfortable cotton oversized shirt for casual wear.",
  category: "Accessories",
  img: img6
},    {
  id: 7,
  title: "White Oversized Shirt",
  price: 120,
  oldPrice: 150,
  discount: 20,
  rating: 4,
  ratingCount: 32,
  description: "Comfortable cotton oversized shirt for casual wear.",
  category: "Accessories",
  img: img7
},    {
  id: 8,
  title: "White Oversized Shirt",
  price: 120,
  oldPrice: 150,
  discount: 20,
  rating: 4,
  ratingCount: 32,
  description: "Comfortable cotton oversized shirt for casual wear.",
  category: "Shoes",
  img: img8
},    
  ];

  // Filtered products
  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter(p => p.category === activeCategory);

    const openDrawer = () => setDrawerOpen(true);
    const closeDrawer = () => setDrawerOpen(false);

  // when a category is selected from the drawer we want to close it too
  const handleCategoryFromDrawer = (cat) => {
    setActiveCategory(cat);
    closeDrawer();
  };    


  return (
    <>
    <div className="blog-container">
      {/* Top Navbar */}
      <BlogNav activeCategory={activeCategory} setActiveCategory={setActiveCategory} openSidebar={openDrawer} />

      {/* Main layout (visible on tablet+; hidden on small screens via CSS)  */}
      <div className="blog-main">
        {/* Sidebar */}
        <aside className="blog-sidebar">
          <BlogSidebar activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
        </aside>
        {/* Products */}
        <main className="blog-products">
          <BlogProducts products={filteredProducts} />
        </main>
      </div>
       {/* Drawer for mobile sidebar */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={closeDrawer}
        className="DrawerIconStyle"
      >
        <Box sx={{ width: "100%", p: 1 }}>
          <BlogSidebar
            activeCategory={activeCategory}
            // pass a setter that also closes drawer
            setActiveCategory={handleCategoryFromDrawer}
          />
        </Box>
      </Drawer>
    </div>
    
    </>
  );
};

export default Blog;
