import React from "react";
import "./blog.css";
import img1 from './blog assets/blog-1.webp';
import img2 from './blog assets/blog-2.webp';
import img3 from './blog assets/blog-3.webp';
import img4 from './blog assets/blog-4.webp';
import img5 from './blog assets/blog-5.webp';
import img6 from './blog assets/blog-6.webp';
import img7 from './blog assets/blog-7.webp';
import img8 from './blog assets/blog-8.webp';

const BlogSidebar = ({ activeCategory, setActiveCategory }) => {
  const categories = ["All", "Accessories", "Bags", "Shoes", "Glasses", "Clothes", "New In"];
  const tags = ["Fashion", "Trends", "Style", "Summer", "Winter", "Casual"];

  return (
    <div className="sidebar-container">
      {/* Categories */}
      <div className="sidebar-section">
        <h3 className="sidebar-title">Categories</h3>
        <ul className="sidebar-list">
          {categories.map((item) => (
               <li
              key={item}
              className={activeCategory === item ? "active" : ""}
              onClick={() => setActiveCategory(item)}
            >
              {item}
            </li>
          ))}
         </ul>
      </div>

      {/* Related Posts */}
      <div className="sidebar-section">
        <h3 className="sidebar-title">Related Posts</h3>
        <div className="related-post">
          <img src={img2} alt="Post" />
          <div>
            <span className="post-date">Nov 20, 2024</span>
            <p className="post-title">Trends from Around the World</p>
          </div>
        </div>
        <div className="related-post">
          <img src={img5} alt="Post" />
          <div>
            <span className="post-date">Nov 20, 2024</span>
            <p className="post-title">Get the Look for Less</p>
          </div>
        </div>
      </div>

      {/* Tags */}
      <div className="sidebar-section">
        <h3 className="sidebar-title">Tags</h3>
        <div className="tags">
          {tags.map((tag) => {
            <span key={tag} className="tag">{tag}</span>
          })}
        </div>
      </div>
    </div>
  );
};

export default BlogSidebar;
