import React from "react";
import { useHistory } from "react-router-dom"; // v5 me useHistory
// import "latestdrops.css";
import AllJewelry from "./jewelry assets/18-kt-jewellery.webp";
import Gold from "./jewelry assets/kundan-stories-desktop.webp";
import Diamond from "./jewelry assets/elan-desktop.webp";
import Earrings from "./jewelry assets/51F1D1SERAGACZ_2.webp";
import Ring from "./jewelry assets/50D4I1FNLAA09_2.webp";
import Dailywear from "./jewelry assets/dailywear-desktop-new-hr.webp";
import Collections from "./jewelry assets/into-eternity-banners-desktop.webp";
import Wedding from "./jewelry assets/12.png";
import Gifting from "./jewelry assets/shopping.webp";





const Jewelry = () => {
  const history = useHistory(); // v5 hook

const cards = [
  {
    id: 1,
    size: "tall",
    title: "All Jewelry",
    text: "Luxury crafted for every occasion.",
    img: AllJewelry,
  },
  {
    id: 2,
    size: "big",
    title: "Gold",
    text: "Pure elegance in gold.",
    img: Gold,
  },
  {
    id: 3,
    size: "small",
    title: "Earrings",
    text: "Timeless sparkle.",
    img: Earrings,
  },
  {
    id: 4,
    size: "small",
    title: "Diamond",
    text: "Unmatched brilliance.",
    img: Diamond,
  },
  {
    id: 5,
    size: "small",
    title: "Ring",
    text: "Crafted to perfection.",
    img: Ring,
  },
  {
    id: 6,
    size: "small",
    title: "Daily Wear",
    text: "Subtle. Stylish. Premium.",
    img: Dailywear,
  },
  // {
  //   id: 7,
  //   size: "big",
  //   title: "Collections",
  //   text: "Curated exclusivity.",
  //   img: Collections,
  // },
  {
    id: 8,
    size: "big",
    title: "Wedding",
    text: "Elegance that lasts.",
    img: Wedding,
  },
  {
    id: 9,
    size: "small",
    title: "Gifting",
    text: "Luxury made memorable.",
    img: Gifting,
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

export default Jewelry;

