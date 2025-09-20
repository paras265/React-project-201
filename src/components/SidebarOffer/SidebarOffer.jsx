
import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Button,
  IconButton,
  Card,
  CardMedia,
  CardContent,
  Chip,
  Stack
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import './SidebarOffer.css';
import img1 from './SidebarOffer assets/product-14_540x.webp';
import img2 from './SidebarOffer assets/product-22_540x.webp';
import img3 from './SidebarOffer assets/product-25_540x.webp';
import img4 from './SidebarOffer assets/product-31_540x.webp';
import img5 from './SidebarOffer assets/product-40_540x.webp';
import img6 from './SidebarOffer assets/product-54_540x.webp';
import img7 from './SidebarOffer assets/product-72_540x.webp';
import img8 from './SidebarOffer assets/product-76_540x.webp';
import img9 from './SidebarOffer assets/product-54_540x.webp';


const SidebarOffer = () => {
  const [showSidebar, setShowSidebar] = useState(false);

  useEffect(() => {
    const show = () => setShowSidebar(true);
    const interval = setInterval(show, 5 * 60 * 1000); // every 10 minutes
    const timeout = setTimeout(show, 5 * 60 * 1000); // first time after 10 mins

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  const handleClose = () => {
    setShowSidebar(false);
  };

  return (
    <Box className={`sidebar-offer ${showSidebar ? 'show' : ''}`}>
      <Box className="sidebar-header">
        <IconButton onClick={handleClose}>
          <CloseIcon />
        </IconButton>
      </Box>

      <Box className="sidebar-banner">
        <Typography variant="h5" fontWeight={600}>BEFORE YOU LEAVE…</Typography>
        <Typography mt={1}>
          Take <span className="highlight">15% off</span> your first order
        </Typography>
        <Typography>Enter the code: <strong>CODE15OFF</strong></Typography>
        <Button variant="contained" className="continue-btn">CONTINUE SHOPPING</Button>
      </Box>

      <Typography className="sidebar-title">Recommended</Typography>

      <Box className="product-list">
        {[...Array(5)].map((_, index) => (
          <Card className="product-card" key={index}>
            <CardMedia
              component="img"
              height="150"
              image={img1}
              alt="Product"
            />
            <CardContent>
              <Typography variant="subtitle1">Product Name</Typography>
              <Typography variant="body2">$20.00</Typography>
              <Stack direction="row" spacing={1} mt={1}>
                <Chip label="M" variant="outlined" size="small" />
                <Chip label="L" variant="outlined" size="small" />
                <Chip label="+1" variant="outlined" size="small" />
              </Stack>
              <Box mt={1} display="flex" alignItems="center" justifyContent="space-between">
                <Button variant="outlined" size="small">Add To Cart</Button>
                <IconButton size="small">
                  <FavoriteBorderIcon />
                </IconButton>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default SidebarOffer;
