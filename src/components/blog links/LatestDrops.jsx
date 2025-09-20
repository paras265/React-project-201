import React from "react";
import { useHistory } from "react-router-dom";  // v5 me useHistory
import "./latestdrops.css";
import bags from "./blog links assets/shopping (2).webp";
import shoes from "./blog links assets/young-couple-love-posing-old-town-cropped-feet_285396-3218.avif";
import jewelery from "./blog links assets/190-CHFA-1054_5_3ad3a9b0-5076-482e-b320-382191934a19.webp";
import glasses from "./blog links assets/Is-there-any-difference-between-mens-and-womens-sunglasses-786915.jpg";
import watches from "./blog links assets/black-men-s-luxury-new-leather-belt-watch-for-boys-new-model-original-imagect4tgwtypdf.webp";
import makeup from "./blog links assets/services-mecca-natural-1-1304x1738.jpg";
import mensfashion from "./blog links assets/pngtree-male-model-in-tailored-suit-during-clean-studio-fashion-shoot-image_17440721.jpg";
import womensfashion from "./blog links assets/fashion-portrait-beautiful-young-blonde-woman-white-shirt-studio-gray-background-52375494.webp";
import kidsfashion from "./blog links assets/fashion-boy-girl-full-length-portrait-happy-over-bright-yellow-background-kid-s-121278365.webp";


const LatestDrops = () => {

  const history = useHistory();  // v5 hook

  const cards = [
     {
      id: 1,
      size: "big",
      title: "HandBags",
      text: "Explore premium handbags designed for every occasion.",
      img: bags,
      // animation: "fade-up",
    },
    {
      id: 2,
      size: "tall",
      title: "Shoes",
      text: "Step into style with our latest shoe collection.",
      img: shoes,
      // animation: "fade-right",
    },
    {
      id: 3,
      size: "small",
      title: "Jewelery",
      text: "Shine bright with timeless and modern jewelry pieces.",
      img: jewelery,
      // animation: "zoom-in",
    },
    {
      id: 4,
      size: "big",
      title: "Glasses",
      text: "Upgrade your look with our chic eyewear styles.",
      img: glasses,
      // animation: "fade-left",
    },
    {
      id: 5,
      size: "small",
      title: "Watches",
      text: "Stay classy with luxury watches crafted to perfection.",
      img: watches,
      // animation: "fade-up",
    },
    {
      id: 6,
      size: "big",
      title: "Makeup",
      text: "Enhance your beauty with our exclusive makeup range.",
      img: makeup,
      // animation: "zoom-in-up",
    },
    {
      id: 7,
      size: "tall",
      title: "Men's Fashion",
      text: "Discover the latest trends in men's fashion and style.",
      img: mensfashion,
      // animation: "fade-right",
    },
    {
      id: 8,
      size: "small",
      title: "Women's Fashion",
      text: "Elegant and trendy outfits for every woman.",
      img: womensfashion,
      // animation: "fade-left",
    },
    {
      id: 9,
      size: "tall",
      title: "Children's Wear",
      text: "Cute and comfy fashion for your little ones.",
      img: kidsfashion,
      // animation: "fade-up",
    },
  ];

  return (
    <div className="grid-container ">
      {cards.map((card) => (
        <div key={card.id} className={`card ${card.size}`} data-aos={card.animation} >
          <img src={card.img} alt={card.title} />
          <div className="card-content">
            <div className="overlay">
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <button onClick={() => history.push(`/category/${card.title}`)} >Explore</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LatestDrops;
