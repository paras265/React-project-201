import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Badge from '@mui/material/Badge';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import useMediaQuery from '@mui/material/useMediaQuery';
import MenuIcon from '@mui/icons-material/Menu';

// Icons
import FacebookIcon from '@mui/icons-material/Facebook';
import CloseIcon from '@mui/icons-material/Close';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import MusicNoteIcon from '@mui/icons-material/MusicNote';
import SearchIcon from '@mui/icons-material/Search';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';

const As = () => {
  const isMobile = useMediaQuery('(max-width:900px)');
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [shopAnchorEl, setShopAnchorEl] = React.useState(null);
  const [productAnchorEl, setProductAnchorEl] = React.useState(null);

  const handleOpenShopMenu = (event) => setShopAnchorEl(event.currentTarget);
  const handleCloseShopMenu = () => setShopAnchorEl(null);

  const handleOpenProductMenu = (event) => setProductAnchorEl(event.currentTarget);
  const handleCloseProductMenu = () => setProductAnchorEl(null);

  return (
    <AppBar position="sticky" sx={{ backgroundColor: 'white', color: 'black', boxShadow: 'none' }}>
      {/* Top Bar */}
      <Box sx={{ borderBottom: '1px solid #ddd' }}>
        <Container maxWidth="xl">
          <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
            {/* Left: Social Icons */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <FacebookIcon fontSize="small" />
              <CloseIcon fontSize="small" />
              <WhatsAppIcon fontSize="small" />
              <MusicNoteIcon fontSize="small" />
            </Box>

            {/* Center: Logo */}
            <Typography
              variant="h5"
              component="div"
              sx={{
                fontFamily: 'serif',
                fontWeight: 600,
                fontSize: '28px',
                textAlign: 'center',
              }}
            >
              LUMEI
            </Typography>

            {/* Right: Icons or Hamburger */}
            {isMobile ? (
              <IconButton onClick={() => setDrawerOpen(true)}>
                <MenuIcon />
              </IconButton>
            ) : (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <SearchIcon />
                <PersonOutlineIcon />
                <Badge badgeContent={0} color="error">
                  <FavoriteBorderIcon />
                </Badge>
                <Badge badgeContent={0} color="error">
                  <ShoppingBagOutlinedIcon />
                </Badge>
              </Box>
            )}
          </Toolbar>
        </Container>
      </Box>

      {/* Bottom Bar (Nav Links) */}
      {!isMobile && (
        <Box sx={{ backgroundColor: 'white', py: 1 }}>
          <Container maxWidth="xl">
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 4 }}>
              <Button sx={{ color: 'black', fontWeight: 500 }}>Home</Button>
              <Button
                sx={{ color: 'black', fontWeight: 500 }}
                onClick={handleOpenShopMenu}
              >
                Shop
              </Button>
              <Menu
                anchorEl={shopAnchorEl}
                open={Boolean(shopAnchorEl)}
                onClose={handleCloseShopMenu}
              >
                <MenuItem onClick={handleCloseShopMenu}>All Products</MenuItem>
                <MenuItem onClick={handleCloseShopMenu}>New Arrivals</MenuItem>
              </Menu>
              <Button
                sx={{ color: 'black', fontWeight: 500 }}
                onClick={handleOpenProductMenu}
              >
                Product
              </Button>
              <Menu
                anchorEl={productAnchorEl}
                open={Boolean(productAnchorEl)}
                onClose={handleCloseProductMenu}
              >
                <MenuItem onClick={handleCloseProductMenu}>Accessories</MenuItem>
                <MenuItem onClick={handleCloseProductMenu}>Collections</MenuItem>
              </Menu>
              <Button sx={{ color: 'black', fontWeight: 500 }}>Blog</Button>
              <Button sx={{ color: 'black', fontWeight: 500 }}>Featured</Button>
            </Box>
          </Container>
        </Box>
      )}

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <List sx={{ width: 250 }}>
          {['Home', 'Shop', 'Product', 'Blog', 'Featured'].map((text) => (
            <ListItem button key={text}>
              <ListItemText primary={text} />
            </ListItem>
          ))}
        </List>
      </Drawer>
    </AppBar>
  );
};

export default As;

// /* Product card */
// .product-card {
//   background: #fff;
//   border-radius: 16px;
//   overflow: hidden;
//   position: relative;
//   transition: all 0.4s ease;
//   box-shadow: 0 4px 20px rgba(0, 0, 0, 0.07);
// }

// .product-card:hover {
//   transform: translateY(-8px);
//   box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
// }

// /* Image wrapper with animation */
// .image-container {
//   position: relative;
//   overflow: hidden;
//   height: 280px;
//   background: #f1f1f1;
// }

// .product-image {
//   width: 100%;
//   height: 100%;
//   object-fit: cover;
//   transition: opacity 0.4s ease, transform 0.4s ease;
// }

// .product-card:hover .product-image {
//   transform: scale(1.1) rotate(1deg);
// }

// /* Product info */
// .product-info {
//   padding: 20px 15px;
//   text-align: center;
//   transition: all 0.3s ease;
// }

// .product-title {
//   font-size: 17px;
//   font-weight: 600;
//   color: #333;
//   margin-bottom: 5px;
//   transition: color 0.3s;
// }

// .product-price {
//   font-size: 16px;
//   color: #666;
//   font-weight: 500;
//   margin-bottom: 10px;
//   transition: color 0.3s;
// }

// .product-card:hover .product-title,
// .product-card:hover .product-price {
//   color: #000;
// }

// /* Color dots */
// .color-dots {
//   display: flex;
//   justify-content: center;
//   margin-top: 8px;
// }

// .color-dot {
//   width: 16px;
//   height: 16px;
//   margin: 0 4px;
//   border-radius: 50%;
//   border: 1px solid #ddd;
//   transition: transform 0.3s;
// }

// .color-dot:hover {
//   transform: scale(1.2);
//   border-color: #000;
// }


// /* Add to Cart button */
// .add-to-cart-btn {
//   position: absolute;
//   bottom: 20px;
//   left: 50%;
//   transform: translate(-50%, 20px);
//   background: #92614c;
//   color: #fff;
//   border: none;
//   padding: 10px 24px;
//   font-weight: 600;
//   font-size: 14px;
//   border-radius: 30px;
//   opacity: 0;
//   pointer-events: none;
//   transition: all 0.4s ease;
//   box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
//   cursor: pointer;
// }

// .product-card:hover .add-to-cart-btn {
//   opacity: 1;
//   transform: translate(-50%, 0);
//   pointer-events: auto;
// }

// .add-to-cart-btn:hover {
//   background-color: #fff;
//   color: #000;
//   /* border: 1px solid #000; */
//   transform: translate(-50%, -4px);
// }
