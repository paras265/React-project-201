import React from "react";
import "./fiveimg.css";
import img1 from './five imgs assets/insta-1.webp';
import img2 from './five imgs assets/insta-2.webp';
import img3 from './five imgs assets/insta-3.webp';
import img4 from './five imgs assets/insta-4.webp';
import img5 from './five imgs assets/insta-5.webp';


const FiveImgs = () => {
  return (
    <div className="container-fluid page-4">
      
        

        <section className="imgbox">
          <div className="imgcontainer">
            <img src={img1} alt="Air" />
            <img src={img2} alt="Land" />
            <img src={img3} alt="Sea" />
            <img src={img4} alt="Space" />
            <img src={img5} alt="Cyber" />
          </div>
        </section>
      </div>
   
  );
};

export default FiveImgs;
