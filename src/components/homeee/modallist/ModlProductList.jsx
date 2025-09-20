import React, { useState } from "react";
import {
  Modal,
  Box,
  Typography,
  Chip,
  Stack,
  IconButton,
  Button,
  Fade,
  Backdrop,
  Grid,
  useMediaQuery,
} from "@mui/material";
import Large from "./modlList assets/lookbook-1.webp";
import p1 from "./modlList assets/product-25_360x (1).jpg";
import p11 from "./modlList assets/product-25_360x.jpg";
import CloseIcon from "@mui/icons-material/Close";
import { useTheme } from "@mui/material/styles";

import "./ShopThisLook.css";

import Slider from "react-slick";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

// Dummy carousel data
const carouselData = [
  [
    {
      image: p1,
      title: "Red Hat",
      price: "$20",
      rating: 4.5,
      reviews: 120,
      discount: "20% OFF",
      sizes: ["S", "M", "L"],
      colors: ["#FF0000", "#000000"],
      stock: "In Stock",
      brand: "Nike",
      description: "Casual summer hat",
    },
    {
      image: p1,
      title: "Cool Jeans",
      price: "$40",
      rating: 4.2,
      reviews: 89,
      discount: "10% OFF",
      sizes: ["30", "32", "34", "36"],
      colors: ["#1E90FF", "#000000"],
      stock: "Only 3 left",
      brand: "Levis",
      description: "Slim fit denim jeans",
    },
    {
      image: p1,
      title: "Silk Top",
      price: "$35",
      rating: 4.8,
      reviews: 200,
      discount: "New Arrival",
      sizes: ["S", "M", "L", "XL"],
      colors: ["#FFC0CB", "#FFFFFF"],
      stock: "In Stock",
      brand: "Zara",
      description: "Elegant silk top for parties",
    },
  ],
  [
    {
      image: p1,
      title: "Leather Belt",
      price: "$18",
      rating: 4.1,
      reviews: 60,
      discount: "15% OFF",
      sizes: ["M", "L"],
      colors: ["#654321", "#000000"],
      stock: "In Stock",
      brand: "Gucci",
      description: "Genuine leather belt",
    },
    {
      image: p1,
      title: "Backpack",
      price: "$65",
      rating: 4.6,
      reviews: 140,
      discount: "30% OFF",
      sizes: ["Standard"],
      colors: ["#000000", "#228B22"],
      stock: "Limited Stock",
      brand: "Adidas",
      description: "Durable travel backpack",
    },
    {
      image: p1,
      title: "Sneakers",
      price: "$50",
      rating: 4.7,
      reviews: 310,
      discount: "25% OFF",
      sizes: ["7", "8", "9", "10"],
      colors: ["#FFFFFF", "#000000", "#FF0000"],
      stock: "In Stock",
      brand: "Puma",
      description: "Comfortable running sneakers",
    },
  ],
  [
    {
      image: p1,
      title: "Shades",
      price: "$30",
      rating: 4.3,
      reviews: 95,
      discount: "Hot Deal",
      sizes: ["One Size"],
      colors: ["#000000", "#808080"],
      stock: "In Stock",
      brand: "Ray-Ban",
      description: "Stylish UV protection sunglasses",
    },
    {
      image: p1,
      title: "Wrist Watch",
      price: "$70",
      rating: 4.9,
      reviews: 500,
      discount: "Special Edition",
      sizes: ["Adjustable"],
      colors: ["#DAA520", "#000000"],
      stock: "Only 2 left",
      brand: "Rolex",
      description: "Luxury wrist watch",
    },
    {
      image: p1,
      title: "Boots",
      price: "$90",
      rating: 4.4,
      reviews: 150,
      discount: "Winter Sale",
      sizes: ["8", "9", "10", "11"],
      colors: ["#A0522D", "#000000"],
      stock: "In Stock",
      brand: "Timberland",
      description: "Rugged leather boots",
    },
  ],
];

const sliderSettings = {
  dots: true,
  infinite: true,
  arrows: false,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 1024,
      settings: { slidesToShow: 1 },
    },
    {
      breakpoint: 768,
      settings: { slidesToShow: 1 },
    },
    {
      breakpoint: 480,
      settings: { slidesToShow: 1 },
    },
  ],
};

// Dummy data for hotspots
const productData = [
  {
    top: "28%",
    left: "46%",
    image: p1,
    hoverimg: p11,
    title: "Dad Baseball Cap",
    price: "$20.00",
    colors: ["#1e4d2b", "#000", "#fff"],
  },
  {
    top: "47%",
    left: "53%",
    image: p1,
    hoverimg: p11,
    title: "Elite Silk Scarf",
    price: "$20.00",
    colors: ["#f0f0f0", "#1a1a1a"],
  },
  {
    top: "65%",
    left: "45%",
    image: p1,
    hoverimg: p11,
    title: "Glittery Trainers",
    price: "$30.00",
    colors: ["#ccc", "#999"],
  },
];

const ModlProductList = () => {
  const [open, setOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleOpen = (product) => {
    setSelectedProduct(product);
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  return (
    <div className="modl-wrapper">
      {/* Left section */}
      <div className="modl-left">
       <Slider {...sliderSettings}>
  {carouselData.map((group, pageIndex) => (
    <div key={pageIndex} className="carousel-page">
      {group.map((item, idx) => (
        <Box key={idx} className="carousel-card">
          {/* Image Section */}
          <div className="carousel-img-wrapper">
            <img
              src={item.image}
              alt={item.title}
              className="carousel-img"
            />
            <div className="carousel-icons">
              <IconButton>
                <ShoppingCartIcon />
              </IconButton>
              <IconButton>
                <FavoriteBorderIcon />
              </IconButton>
            </div>
          </div>

          {/* Title */}
          <Typography variant="body1" align="center" mt={1} fontWeight="bold">
            {item.title}
          </Typography>

          {/* Brand */}
          <Typography variant="body2" align="center" color="textSecondary">
            Brand: {item.brand}
          </Typography>

          {/* Price + Discount */}
          <Typography variant="subtitle1" align="center" fontWeight="bold">
            {item.price}{" "}
            <span style={{ color: "green", fontSize: "0.9rem" }}>
              {item.discount}
            </span>
          </Typography>

          {/* Rating + Reviews */}
          <Typography variant="body2" align="center" color="textSecondary">
            ⭐ {item.rating} ({item.reviews} reviews)
          </Typography>

          {/* Sizes */}
          <Typography variant="body2" align="center" mt={1}>
            Sizes: {item.sizes.join(", ")}
          </Typography>

          {/* Colors */}
          <Typography variant="body2" align="center">
            Colors: {item.colors.join(", ")}
          </Typography>

          {/* Stock Info */}
          <Typography
            variant="body2"
            align="center"
            color={item.stock > 0 ? "green" : "red"}
            mt={1}
          >
            {item.stock > 0 ? `In Stock (${item.stock} left)` : "Out of Stock"}
          </Typography>

          {/* Short Description */}
          <Typography
            variant="body2"
            align="center"
            color="textSecondary"
            mt={1}
          >
            {item.description}
          </Typography>
        </Box>
      ))}
    </div>
  ))}
</Slider>

      </div>

      {/* Right section */}
      <div className="modl-right">
        <img src={Large} alt="Model Look" className="modl-main-image" />
        {productData.map((product, index) => (
          <div
            key={index}
            className="modl-hotspot"
            style={{ top: product.top, left: product.left }}
            onClick={() => handleOpen(product)}
          />
        ))}
      </div>

      {/* Modal */}
      <Modal
        open={open}
        onClose={handleClose}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{ timeout: 300 }}
      >
        <Fade in={open}>
          <Box className="product-modal">
            {selectedProduct && (
              <>
                <IconButton
                  aria-label="close"
                  className="modal-close-button"
                  onClick={handleClose}
                >
                  <CloseIcon />
                </IconButton>

                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.title}
                  className="modal-product-image"
                />
                <Typography variant="h6" sx={{ mt: 1 }}>
                  {selectedProduct.title}
                </Typography>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  {selectedProduct.price}
                </Typography>
                <Stack direction="row" sx={{ mb: 2, justifyContent: "center" }}>
                  {selectedProduct.colors.map((color, idx) => (
                    <Chip
                      key={idx}
                      sx={{
                        backgroundColor: color,
                        width: 24,
                        height: 24,
                        borderRadius: "50%",
                        border: "1px solid #aaa",
                      }}
                    />
                  ))}
                </Stack>
                <Button variant="contained" color="primary">
                  Add to Cart
                </Button>
              </>
            )}
          </Box>
        </Fade>
      </Modal>
    </div>
  );
};

export default ModlProductList;
