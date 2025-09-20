import React from "react";
import "./threeimg.css";
import img1 from './three imgs assets/banner-3.webp';
import img2 from './three imgs assets/banner-4.webp';
import img3 from './three imgs assets/banner-5.webp';


const ThreeImg = () => {
  return (
    <div className="three-container">
      {/* Left Image */}
      <div className="img-item">
        <img
          src={img1}
          alt="Model"
          className="three-img"
        />
              <div className="three-hover-scroll-btn middle-btn">BASIC STYLE</div>
      </div>

      {/* Middle Image */}
      <div className="img-item">
        <img
          src={img2}
          alt="Bag"
          className="three-img"
        />
        <div className="three-hover-scroll-btn middle-btn">BASIC STYLE</div>
      </div>

      {/* Right Image with Text */}
      <div className="img-item right-banner">
        <img
          src={img3}
          alt="Sale"
          className="three-img"
        />
        <div className="text-overlay">
          <p className="small-title">STROLLING AROUND</p>
          <h1 className="big-title">Big Sale</h1>
          <p className="desc">Elevate every look with these exclusive wear-on repeat…</p>
          <button className="see-more-btn">See More</button>
        </div>
      </div>
    </div>
  );
};

export default ThreeImg;
