// CategoryCarousel.jsx
import React from "react";
import Slider from "react-slick";
import { Box, Typography, Breadcrumbs, Link } from "@mui/material";
import { ArrowBackIos, ArrowForwardIos } from "@mui/icons-material";
import './CategoryCarousel.css';
// Images
import img1 from "./cc assets/categories-1.avif";
import img2 from "./cc assets/categories-1_56a2695c-f1e6-48c0-a6cd-21ac3e6f64ee.avif";
import img3 from "./cc assets/categories-2.avif";
import img4 from "./cc assets/categories-3.avif";
import img5 from "./cc assets/categories-4.avif";
import img6 from "./cc assets/categories-6.avif";
import img7 from "./cc assets/categories-2.avif";

const categories = ["ALL", "ACCESSORIES", "GLASSES", "BAGS", "NEW IN", "CLOTHES", "SHOES"];

const CustomPrevArrow = (props) => {
  const { onClick } = props;
  return (
    <div className="custom-arrow prev" onClick={onClick}>
      <ArrowBackIos />
    </div>
  );
};

const CustomNextArrow = (props) => {
  const { onClick } = props;
  return (
    <div className="custom-arrow next" onClick={onClick}>
      <ArrowForwardIos />
    </div>
  );
};

const CategoryCarousel = ( { onSelect } ) => {
  const settings = {
  dots: false,
  infinite: false,
  speed: 600,
  slidesToShow: 4,
  slidesToScroll: 1, // scroll one at a time
  arrows: true,
  prevArrow: <CustomPrevArrow />,
  nextArrow: <CustomNextArrow />,
  responsive: [
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        centerMode: true,
        centerPadding: '20px'
      },
    },
  ],
};


  return (
    
    <Box className="category-carousel-wrapper">
      <Typography variant="h4" align="center" className="title">
        Products
      </Typography>

      <Breadcrumbs separator=" / " aria-label="breadcrumb" className="breadcrumbs">
        <Link underline="hover" color="inherit" href="/">
          Home
        </Link>
        <Typography color="text.primary">Products</Typography>
      </Breadcrumbs>

      <Slider {...settings} className="category-carousel" >
        {categories.map((category, index) => (
          <Box className="category-item fade-in" key={index} onClick={() => onSelect(category)}
      style={{ cursor: 'pointer' }} >
            <img src={ 
          index === 0 ? img1 :
          index === 1 ? img2 :
          index === 2 ? img3 :
          index === 3 ? img4 :
          index === 4 ? img5 :
          index === 5 ? img6 :
          index === 6 ? img7 :
          ""
          } 
          alt={category} 
          />
            <Typography className="category-name">{category}</Typography>
          </Box>
        ))}
      </Slider>
    </Box>
  );
};

export default CategoryCarousel;
