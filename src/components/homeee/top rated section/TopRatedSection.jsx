import React, { useState } from "react";
import {
  Box,
  Grid,
  Typography,
  Button,
  Chip,
  Stack,
  IconButton,
  Modal,
  Fade,
} from "@mui/material";
import { FavoriteBorder, Favorite, ShoppingCart, Close } from "@mui/icons-material";
import { motion } from "framer-motion";  // 👈 Import Framer Motion
import "./topratedsection.css";

// Image imports
import img1 from './top rated section assets/product-10_540x.webp';
import img2 from './top rated section assets/product-14_540x.webp';
import img3 from './top rated section assets/product-18_540x (1).webp';
import img4 from './top rated section assets/product-22_540x.webp';
import img5 from './top rated section assets/product-25_540x.webp';
import img6 from './top rated section assets/product-31_540x.webp';
import img7 from './top rated section assets/product-34_540x (1).webp';
import img8 from './top rated section assets/product-40_540x.webp';
import img9 from './top rated section assets/product-54_540x.webp';
import img10 from './top rated section assets/product-62_540x.jpg';
import img11 from './top rated section assets/product-54_540x.webp';
import img12 from './top rated section assets/product-72_540x.webp';
import img13 from './top rated section assets/product-76_540x.webp';
import img14 from './top rated section assets/product-34_540x.webp';
import img15 from './top rated section assets/product-22_540x.webp';
import img16 from './top rated section assets/product-18_540x (1).webp';

// Dummy product data
const products = [
  { category: "CLOTHES", id: 1, name: "Modern Blazer", price: "$120", image: img1, hoverImage: img2, colors: ["#000", "#92614c", "#c4c4c4"], sizes: ["S", "M", "L", "+1"] },
  { category: "CLOTHES", id: 2, name: "Silk Gown", price: "$220", image: img3, hoverImage: img4, colors: ["#e91e63", "#000", "#f5f5dc"], sizes: ["S", "M", "L"] },
  { category: "CLOTHES", id: 3, name: "Modern Blazer", price: "$120", image: img5, hoverImage: img6, colors: ["#000", "#92614c", "#c4c4c4"], sizes: ["S", "M", "L", "+1"] },
  { category: "CLOTHES", id: 4, name: "Silk Gown", price: "$220", image: img7, hoverImage: img8, colors: ["#e91e63", "#000", "#f5f5dc"], sizes: ["S", "M", "L"] },
  { category: "BAGS", id: 5, name: "Modern Blazer", price: "$120", image: img9, hoverImage: img10, colors: ["#000", "#92614c", "#c4c4c4"], sizes: ["S", "M", "L", "+1"] },
  { category: "BAGS", id: 6, name: "Silk Gown", price: "$220", image: img11, hoverImage: img12, colors: ["#e91e63", "#000", "#f5f5dc"], sizes: ["S", "M", "L"] },
  { category: "BAGS", id: 7, name: "Modern Blazer", price: "$120", image: img13, hoverImage: img14, colors: ["#000", "#92614c", "#c4c4c4"], sizes: ["S", "M", "L", "+1"] },
  { category: "BAGS", id: 8, name: "Silk Gown", price: "$220", image: img15, hoverImage: img16, colors: ["#e91e63", "#000", "#f5f5dc"], sizes: ["S", "M", "L"] },
  { category: "NEW IN", id: 9, name: "Modern Blazer", price: "$120", image: img1, hoverImage: img2, colors: ["#000", "#92614c", "#c4c4c4"], sizes: ["S", "M", "L", "+1"] },
  { category: "NEW IN", id: 10, name: "Silk Gown", price: "$220", image: img3, hoverImage: img4, colors: ["#e91e63", "#000", "#f5f5dc"], sizes: ["S", "M", "L"] },
  { category: "ACCESSORIES", id: 14, name: "Silk Gown", price: "$220", image: img11, hoverImage: img12, colors: ["#e91e63", "#000", "#f5f5dc"], sizes: ["S", "M", "L"] },
  { category: "ACCESSORIES", id: 15, name: "Modern Blazer", price: "$120", image: img13, hoverImage: img14, colors: ["#000", "#92614c", "#c4c4c4"], sizes: ["S", "M", "L", "+1"] },
  { category: "ACCESSORIES", id: 16, name: "Silk Gown", price: "$220", image: img15, hoverImage: img16, colors: ["#e91e63", "#000", "#f5f5dc"], sizes: ["S", "M", "L"] },
];

const TopRatedSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("ACCESSORIES");
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [modalProduct, setModalProduct] = useState(null);

  const handleAddToCart = (product) => {
    alert(`🛒 ${product.name} added to cart!`);
  };

  const handleToggleFavorite = (id) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    );
  };

  const handleOpenModal = (product) => {
    setModalProduct(product);
  };

  const handleCloseModal = () => {
    setModalProduct(null);
  };

  return (
    <Box className="top-rated-wrapper">
      <Typography variant="h4" className="title">Top Rated</Typography>

      <Stack direction="row" spacing={2} justifyContent="center" mb={3}>
        {["ACCESSORIES", "BAGS", "CLOTHES", "NEW IN"].map((cat) => (
          <Button
            key={cat}
            className={`nav-btn ${selectedCategory === cat ? "active" : ""}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </Button>
        ))}
      </Stack>

      <Grid container spacing={3} className="product-grid">
        {products
          .filter((p) => p.category === selectedCategory)
          .map((product) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
              <Box className="product-card">
                <Box
                  className="image-wrapper"
                  onClick={() => handleOpenModal(product)}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-img"
                    onMouseOver={(e) => (e.currentTarget.src = product.hoverImage)}
                    onMouseOut={(e) => (e.currentTarget.src = product.image)}
                  />
                  <Box className="action-icons">
                    <IconButton onClick={() => handleAddToCart(product)} className="icon">
                      <ShoppingCart />
                    </IconButton>
                    <IconButton onClick={() => handleToggleFavorite(product.id)} className="icon">
                      {favoriteIds.includes(product.id) ? <Favorite color="error" /> : <FavoriteBorder />}
                    </IconButton>
                  </Box>
                </Box>

                <Typography className="product-name">{product.name}</Typography>
                <Typography className="product-price">{product.price}</Typography>

                <Box className="color-options">
                  {product.colors.map((color, idx) => (
                    <Box key={idx} className="color-dot" style={{ backgroundColor: color }} />
                  ))}
                </Box>

                <Box className="size-options">
                  {product.sizes.map((size, idx) => (
                    <Chip key={idx} label={size} className="size-chip" />
                  ))}
                </Box>
              </Box>
            </Grid>
          ))}
      </Grid>

      <Modal open={!!modalProduct} onClose={handleCloseModal} closeAfterTransition BackdropProps={{ timeout: 400 }}>
        <Fade in={!!modalProduct}>
          <Box className="modal-box">
            {modalProduct && (
              <>
                <IconButton className="modal-close" onClick={handleCloseModal}>
                  <Close />
                </IconButton>
                <img src={modalProduct.image} alt={modalProduct.name} className="modal-image" />
                <Typography variant="h6" gutterBottom>{modalProduct.name}</Typography>
                <Typography>{modalProduct.price}</Typography>
                <Button
                  variant="contained"
                  color="primary"
                  sx={{ mt: 2 }}
                  onClick={() => {
                    handleAddToCart(modalProduct);
                    handleCloseModal();
                  }}
                >
                  Add to Cart
                </Button>
              </>
            )}
          </Box>
        </Fade>
      </Modal>
    </Box>
  );
};

export default TopRatedSection;
