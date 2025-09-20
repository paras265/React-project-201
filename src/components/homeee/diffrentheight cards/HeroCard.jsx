import React from "react";
import './HeroCard.css'
import img1 from './assetsOfHeroCard/banner-1.webp';
import img2 from './assetsOfHeroCard/banner-2.webp';

const HeroCard = () => {
  return (
    <div className="hero-container">
      {/* Left Box */}
      <div className="hero-box left-box">
        <img
          src={img1} // Use your own image
          alt="Woman Fashion"
          className="hero-image"
        />
        <div className="hero-text">
          <h1>Discover Your Style</h1>
          <a href="#" className="see-more">See More</a>
        </div>
      </div>

      {/* Right Box */}
      <div className="hero-box right-box">
        <img
          src={img2} // Use your own image
          alt="Bag"
          className="hero-image"
        />
        <div className="hero-text">
          <h1>Redefine Your Look</h1>
          <a href="#" className="see-more">See More</a>
        </div>
      </div>
    </div>
  );
};

export default HeroCard;
