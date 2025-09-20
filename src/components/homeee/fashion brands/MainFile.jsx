import React from "react";
import "./MainFile.css";
import img1 from './brand logo/e300ab2f1b127e7116efba10fbfb07a2.jpg';
import img2 from './brand logo/idLyFeq-qB_logos.png';
import img3 from './brand logo/idrVhvuiTQ_1754039455884.jpeg';
import img4 from './brand logo/idYJAukByy_1754039721886.png';
import img5 from './brand logo/SSENSE_idgJ_yAKQg_0.png';
import img6 from './brand logo/idSORRQiVe_logos.png';

const MainFile = () => {
  return (
    <div className="logo-scroll-container">
      <div className="logo-track">
        <a href="https://www.ssense.com/en-in/women/sale" target="_blank"><img className="logo" src={img5} alt="SSENSE" /></a>
        <a href="https://www.ruelala.com/boutique/" target="_blank"><img className="logo" src={img1} alt="RueLaLa" /></a>
        <a href="https://inamore.com/" target="_blank"><img className="logo" src={img6} alt="INAMORE" /></a>
        <a href="https://mable.com/lander" target="_blank"><img className="logo" src={img3} alt="MABLE" /></a>
        <a href="https://smkflwr.com/" target="_blank"><img className="logo" src={img4} alt="SMKFLWR" /></a>
        <a href="https://partch.com/" target="_blank"><img className="logo" src={img2} alt="PARTCH" /></a>
        
        {/* Duplicate for infinite scroll effect */}
        <a href="https://www.ssense.com/en-in/women/sale" target="_blank"><img className="logo" src={img5} alt="SSENSE" /></a>
        <a href="https://www.ruelala.com/boutique/" target="_blank"><img className="logo" src={img1} alt="RueLaLa" /></a>
        <a href="https://inamore.com/" target="_blank"><img className="logo" src={img6} alt="INAMORE" /></a>
        <a href="https://mable.com/lander" target="_blank"><img className="logo" src={img3} alt="MABLE" /></a>
        <a href="https://smkflwr.com/" target="_blank"><img className="logo" src={img4} alt="SMKFLWR" /></a>
        <a href="https://partch.com/" target="_blank"><img className="logo" src={img2} alt="PARTCH" /></a>
      </div>
    </div>
  );
};

export default MainFile;
