import React, { useState } from 'react';
import Large from './modlList assets/lookbook-1.webp';
import './ShopThisLook.css';
import {
  Modal,
  Box,
  Typography,
  Chip,
  Stack
} from '@mui/material';

// Dummy data for hotspots
const productData = [
  {
    top: '28%',
    left: '46%',
    image: 'https://i.imgur.com/vP5l6Ff.png',
    title: 'Dad Baseball Cap',
    price: '$20.00',
    colors: ['#1e4d2b', '#000', '#fff']
  },
  {
    top: '47%',
    left: '53%',
    image: 'https://i.imgur.com/7RchYzZ.png',
    title: 'Elite Silk Scarf',
    price: '$20.00',
    colors: ['#f0f0f0', '#1a1a1a']
  },
  {
    top: '65%',
    left: '45%',
    image: 'https://i.imgur.com/r5Ai6gz.png',
    title: 'Glittery Trainers',
    price: '$30.00',
    colors: ['#ccc', '#999']
  }
];

const Hotsport1 = () => {
  const [open, setOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleOpen = (product) => {
    setSelectedProduct(product);
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  return (
    <div className="modl-wrapper">
      {/* Left section placeholder */}
      <div className="modl-left">
        <p>Left section - carousel will come here.</p>
      </div>

      {/* Right section with image and hotspots */}
      <div className="modl-right">
        <img
          src={Large}
          alt="Model Look"
          className="modl-main-image"
        />

        {productData.map((product, index) => (
          <div
            key={index}
            className="modl-hotspot"
            style={{ top: product.top, left: product.left }}
            onClick={() => handleOpen(product)}
          ></div>
        ))}
      </div>

      {/* Modal for product details */}
      <Modal open={open} onClose={handleClose}>
        <Box className="product-modal">
          {selectedProduct && (
            <>
              <img
                src={selectedProduct.image}
                alt={selectedProduct.title}
                className="modal-product-image"
              />
              <Typography variant="h6" sx={{ mt: 2 }}>
                {selectedProduct.title}
              </Typography>
              <Typography variant="body1" sx={{ mb: 2 }}>
                {selectedProduct.price}
              </Typography>
              <Stack direction="row" spacing={1}>
                {selectedProduct.colors.map((color, idx) => (
                  <Chip
                    key={idx}
                    sx={{
                      backgroundColor: color,
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      border: '1px solid #aaa'
                    }}
                  />
                ))}
              </Stack>
            </>
          )}
        </Box>
      </Modal>
    </div>
  );
};

export default Hotsport1;
