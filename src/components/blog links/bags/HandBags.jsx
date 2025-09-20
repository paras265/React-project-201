import React from "react";
import { useHistory } from "react-router-dom"; // v5 me useHistory
// import "latestdrops.css";
import shopbyline from "./bags assets/Hermes_Orange_Dream_3.webp";
import view from "./bags assets/vera-pelle-grab-bag-shoulder-bag-italian-leather-smooth-finish-stunning-handbag-2399-1-p.jpg";
import Crossbody from "./bags assets/download.jpeg";
import Mini from "./bags assets/shopping.webp";
import Shoulder from "./bags assets/shopping (1).webp";
import Tote from "./bags assets/shopping (2).webp";
import BackpacjBelt from "./bags assets/shopping (3).webp";
import Tophandle from "./bags assets/shopping (4).webp";
import Clutchies from "./bags assets/shopping (5).webp";
import Precious from "./bags assets/shopping (6).webp";


const HandBags = () => {
  const history = useHistory(); // v5 hook

const cards = [
  {
    id: 1,
    size: "big",
    title: "Shop by Line",
    text: "Curated luxury collections for every mood.",
    img: shopbyline,
  },
  {
    id: 2,
    size: "tall",
    title: "View All Handbags",
    text: "Explore our complete designer range.",
    img: view,
  },
  {
    id: 3,
    size: "small",
    title: "Crossbody Bags",
    text: "Effortless style, everyday elegance.",
    img: Crossbody,
  },
  {
    id: 4,
    size: "big",
    title: "Mini Bags",
    text: "Small in size, grand in luxury.",
    img: Mini,
  },
  {
    id: 5,
    size: "small",
    title: "Shoulder Bags",
    text: "Timeless grace on your shoulder.",
    img: Shoulder,
  },
  {
    id: 6,
    size: "big",
    title: "Tote Bags",
    text: "Spacious, stylish, and sophisticated.",
    img: Tote,
  },
  {
    id: 7,
    size: "tall",
    title: "Backpack & Belt Bags",
    text: "Luxury meets everyday versatility.",
    img: BackpacjBelt,
  },
  {
    id: 8,
    size: "small",
    title: "Top Handle Bags",
    text: "Classic charm, modern allure.",
    img: Tophandle,
  },
  {
    id: 9,
    size: "tall",
    title: "Clutchies & Evening Bags",
    text: "Your statement for every soirée.",
    img: Clutchies,
  },
  {
    id: 10,
    size: "tall",
    title: "Precious Bags",
    text: "Rare, refined, and radiant.",
    img: Precious,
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

export default HandBags;
