import React from "react";
import { useHistory } from "react-router-dom"; // v5 me useHistory
// import "latestdrops.css";
import shopbyline from "./glasses assets/sgh-mobile-hp-z1-l.avif";
import view from "./glasses assets/istockphoto-621358528-612x612.jpg";
import Aviator from "./glasses assets/UV_Protected_Gold_Black__Aviator_Sunglasses_For_Men___Women_N3ST3UOEYH_2024-08-16_5.webp";
import Wayfares from "./glasses assets/967an_512.webp";
import Round from "./glasses assets/He14f0ddc561b406c86c240ab921029738.avif";
import Square from "./glasses assets/SUNGLASSIC_BLOG_1092d4a6-630e-4969-bc38-0cdd22f4a94e.webp";
import CatEye from "./glasses assets/8aeca2c1b2db0742fd02434b139f729545235464_xxl-1.avif";
import Clubmaster from "./glasses assets/1688374458.9586.avif";
import Rectangle from "./glasses assets/images.jpeg";
import OverSized from "./glasses assets/creature-square-oversized-sunglasses-for-women-men-fashion-flat-top-big-black-frame-shades-product-images-rv8ili8rqb-5-202303231220.webp";
import Shield from "./glasses assets/5371bf7a0420c4c33b97fe794c947303.jpg";
import Sports from "./glasses assets/fresh-start-of-the-day-royalty-free-image-1685997913.avif";



const Glasses = () => {
  const history = useHistory(); // v5 hook

  const cards = [
    {
      id: 1,
      size: "big",
      title: "Shop by Line",
      text: "Explore premium handbags designed for every occasion.",
      img: shopbyline,
      // animation: "fade-up",
    },
    {
      id: 2,
      size: "tall",
      title: "View All Glasses",
      text: "Step into style with our latest shoe collection.",
      img: view,
      // animation: "fade-right",
    },
    {
      id: 3,
      size: "small",
      title: "Aviator",
      text: "Shine bright with timeless and modern jewelry pieces.",
      img: Aviator,
      // animation: "zoom-in",
    },
    {
      id: 4,
      size: "big",
      title: "Wayfares",
      text: "Upgrade your look with our chic eyewear styles.",
      img: Wayfares,
      // animation: "fade-left",
    },
    {
      id: 5,
      size: "small",
      title: "Round",
      text: "Stay classy with luxury watches crafted to perfection.",
      img: Round,
      // animation: "fade-up",
    },
    {
      id: 6,
      size: "big",
      title: "Square",
      text: "Enhance your beauty with our exclusive makeup range.",
      img: Square,
      // animation: "zoom-in-up",
    },
    {
      id: 7,
      size: "tall",
      title: "Cat-Eye",
      text: "Discover the latest trends in men's fashion and style.",
      img: CatEye,
      // animation: "fade-right",
    },
    {
      id: 8,
      size: "small",
      title: "Clubmaster",
      text: "Elegant and trendy outfits for every woman.",
      img: Clubmaster,
      // animation: "fade-left",
    },
    {
      id: 9,
      size: "tall",
      title: "Shield",
      text: "Cute and comfy fashion for your little ones.",
      img: Shield,
      // animation: "fade-up",
    },
    {
      id: 10,
      size: "tall",
      title: "Rectangle",
      text: "Cute and comfy fashion for your little ones.",
      img: Rectangle,
      // animation: "fade-up",
    },
     {
      id: 10,
      size: "tall",
      title: "OverSized",
      text: "Cute and comfy fashion for your little ones.",
      img: OverSized,
      // animation: "fade-up",
    },
    {
      id: 11,
      size: "tall",
      title: "Sports",
      text: "Cute and comfy fashion for your little ones.",
      img: Sports,
      // animation: "fade-up",
    },
  ];
  return (
    <div className="grid-container ">
      {cards.map((card) => (
        <div
          key={card.id}
          className={`card ${card.size}`}
          data-aos={card.animation}
        >
          <img src={card.img} alt={card.title} />
          <div className="card-content">
            <div className="overlay">
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <button onClick={() => history.push(`/category/${card.title}`)}>
                Explore
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Glasses;

