import React from 'react';
import vdo from './blog links assets/loop_DT.webm';

const HeroVideo = () => {
  return (
    <div className="hero-bg-vdo">
      <video autoPlay loop muted playsInline>
        <source src={vdo} type="video/webm" />
      </video>
     
    </div>
  );
};

export default HeroVideo;