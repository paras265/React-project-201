import React, { useState } from "react";

import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import Badge from "@mui/material/Badge";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import useMediaQuery from "@mui/material/useMediaQuery";
import MenuIcon from "@mui/icons-material/Menu";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import Collapse from "@mui/material/Collapse";
import Grid from "@mui/material/Grid";
import { motion } from "framer-motion";


import ExpandMoreIcon from "@mui/icons-material/ExpandMore"; // matireal ui
import { MdKeyboardArrowDown } from "react-icons/md"; // react icons

import HomeIcon from "@mui/icons-material/Home";
import StorefrontIcon from "@mui/icons-material/Storefront";
import CategoryIcon from "@mui/icons-material/Category";
import ArticleIcon from "@mui/icons-material/Article";
import StarIcon from "@mui/icons-material/Star";
import Divider from "@mui/material/Divider";

import "./megamenu.css";

// Icons
import FacebookIcon from "@mui/icons-material/Facebook";
import CloseIcon from "@mui/icons-material/Close";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import SearchIcon from "@mui/icons-material/Search";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import LoginModal from "../login sign up/LoginModal"; // import your modal component
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";

import img1 from "./nav assets/4-5-m-1-data-data.jpg";
import img2 from "./nav assets/pexels-frendsmans-1926769.jpg";

const Navbar = () => {
  const shopMenu = {
  Layout: [
    "Standard",
    "Standard With Banner",
    "Categories Image 1",
    "Categories Image 2",
    "Fullwidth",
    "List view",
    "Simple (Hot)",
    "Mansory",
    "Overlay Header",
    "Collection List 1",
    "Collection List 2 (New)",
    "Collection Slider",
  ],
  Filter: [
    "On top",
    "Dropdown",
    "Side out",
    "Drawer",
    "Sidebar Style 1",
    "Sidebar Style 2 (Hot)",
    "Sidebar Style 3",
    "Sidebar Style 4 (Hot)",
    "Filter Scroll",
  ],
  "Loader & Cart": [
    "Shop Pagination",
    "Shop Load more button",
    "Shop Infinite scrolling",
    "Cart Dropdown",
    "Cart Side out",
    "Cart Page",
  ],
};

  const histry = useHistory();
  const isMobile = useMediaQuery("(max-width:900px)");
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [shopAnchorEl, setShopAnchorEl] = useState(null);
  const [productAnchorEl, setProductAnchorEl] = useState(null);
  const [blogAnchorEl, setBlogAnchorEl] = useState(null);
  const [openLogin, setOpenLogin] = useState(false);
 

  // New helper to close all open menus
  const closeAllMenus = () => {
    setShopAnchorEl(null);
    setProductAnchorEl(null);
    setBlogAnchorEl(null);
  };
  // New dedicated open functions
  const handleOpenShop = (event) => {
    closeAllMenus(); // closes other menus first
    setShopAnchorEl(event.currentTarget);
  };
  const handleOpenProduct = (event) => {
    closeAllMenus();
    setProductAnchorEl(event.currentTarget);
  };
  const handleOpenBlog = (event) => {
    closeAllMenus();
    setBlogAnchorEl(event.currentTarget);
  };

  // const handleOpen = (setter) => (event) => setter(event.currentTarget);

  const [mobileMenu, setMobileMenu] = React.useState({
    shop: false,
    product: false,
    blog: false,
  });

  return (
    <>
      <AppBar
        position="sticky"
        sx={{
          margin: "2px auto",
          display: "flex",
          backgroundColor: "#F2F2F2",
          color: "black",
          boxShadow: "none",
          zIndex: 100000000,
          position: "relative",
        }}
      >
        {/* Top Bar */}
        <Box sx={{ borderBottom: "1px solid #ddd" }}>
          <Container fluid maxWidth="xl">
            <Toolbar sx={{ justifyContent: "space-between", py: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <FacebookIcon fontSize="small" />
                <CloseIcon fontSize="small" />
                <WhatsAppIcon fontSize="small" />
                <MusicNoteIcon fontSize="small" />
              </Box>
              <Typography
                variant="h5"
                component="div"
                sx={{
                  fontFamily: "serif",
                  fontWeight: 600,
                  fontSize: "28px",
                  textAlign: "center",
                }}
                className="brand-title"
              >
                LUMEI
              </Typography>
              {isMobile ? (
                <IconButton onClick={() => setDrawerOpen(true)}>
                  <MenuIcon className="iconsize" />
                </IconButton>
              ) : (
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <SearchIcon className="iconsize" />
                  <IconButton
                    onClick={() => setOpenLogin(true)}
                    color="inherit"
                  >
                    <PersonOutlineIcon className="iconsize" />
                  </IconButton>
                  <Badge badgeContent={1} color="error">
                    <FavoriteBorderIcon className="iconsize" />
                  </Badge>
                  <Badge badgeContent={2} color="error">
                    <ShoppingBagOutlinedIcon className="iconsize" />
                  </Badge>
                </Box>
              )}
            </Toolbar>
          </Container>
        </Box>

        {/* Bottom Bar */}
        {!isMobile && (
          <Box sx={{ backgroundColor: "white", py: 1 }}>
            <Container maxWidth="xl">
              <Box sx={{ display: "flex", justifyContent: "center", gap: 4 }}>
                <Button
                  onClick={() => histry.push("/")}
                  sx={{ color: "black", fontWeight: 500 }}
                  className="menu-btn"
                >
                  Home
                  <MdKeyboardArrowDown />
                </Button>

                <Button
                  sx={{ color: "black", fontWeight: 500 }}
                  // onMouseEnter={(e) => handleOpen(handleOpenShop(e))}
                    onMouseEnter={handleOpenShop} // ✅ direct function reference
                  onMouseLeave={() => setShopAnchorEl(setShopAnchorEl)}
                  onClick={() => histry.push("/ShopMain")}                 
                >
                  SHOP
                  <MdKeyboardArrowDown />
                </Button>
                <Menu
                  anchorEl={shopAnchorEl}
                  open={Boolean(shopAnchorEl)}
                  onClose={() => setShopAnchorEl(null)}
                  anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                  transformOrigin={{ vertical: "top", horizontal: "left" }}
                  MenuListProps={{
                    onMouseEnter: () => setShopAnchorEl(shopAnchorEl),
                    onMouseLeave: () => setShopAnchorEl(null),
                  }}
                  PaperProps={{
                    sx: {
                      width: "100vw",
                      left: 0,
                      right: 0,
                      padding: "50px 80px",
                      backgroundColor: "white",
                      borderTop: "1px solid #eee",
                      boxShadow: "0 8px 24px rgba(0, 0, 0, 0.05)",
                    },
                  }}
                >
                  <Box className="shop-mega-menu">
                    <button
                      className="mega-close-btn"
                      onClick={() => setShopAnchorEl(null)}
                    >
                      &times;
                    </button>
                    {/* Left Image Section */}
                    <Box className="mega-images">
                      <Box className="mega-image-card">
                        <img src={img1} alt="Best Sellers" />
                        <Button variant="contained" className="mega-image-btn">
                          Best Sellers
                        </Button>
                      </Box>
                      <Box className="mega-image-card">
                        <img src={img2} alt="New Arrivals" />
                        <Button variant="contained" className="mega-image-btn">
                          New Arrivals
                        </Button>
                      </Box>
                    </Box>

                    {/* Right Mega Menu Content */}
                    <Box className="mega-content">
                      {/* Layout Column */}
                      <Box className="mega-column">
                        <Typography variant="subtitle1" className="mega-title">
                          Layout
                        </Typography>
                        <ul>
                          <li>Standard</li>
                          <li>Standard With Banner</li>
                          <li>Categories Image 1</li>
                          <li>Categories Image 2</li>
                          <li>Fullwidth</li>
                          <li>List view</li>
                          <li>
                            Simple <span className="label hot">Hot</span>
                          </li>
                          <li>Mansory</li>
                          <li>Overlay Header</li>
                          <li>Collection List 1</li>
                          <li>
                            Collection List 2{" "}
                            <span className="label new">New</span>
                          </li>
                          <li>Collection Slider</li>
                        </ul>
                      </Box>

                      {/* Filter Column */}
                      <Box className="mega-column">
                        <Typography variant="subtitle1" className="mega-title">
                          Filter
                        </Typography>
                        <ul>
                          <li>On top</li>
                          <li>Dropdown</li>
                          <li>Side out</li>
                          <li>Drawer</li>
                          <li>Sidebar Style 1</li>
                          <li>
                            Sidebar Style 2{" "}
                            <span className="label hot">Hot</span>
                          </li>
                          <li>Sidebar Style 3</li>
                          <li>
                            Sidebar Style 4{" "}
                            <span className="label hot">Hot</span>
                          </li>
                          <li>Filter Scroll</li>
                        </ul>
                      </Box>

                      {/* Loader & Cart Column */}
                      <Box className="mega-column">
                        <Typography variant="subtitle1" className="mega-title">
                          Loader & Cart
                        </Typography>
                        <ul>
                          <li>Shop Pagination</li>
                          <li>Shop Load more button</li>
                          <li>Shop Infinite scrolling</li>
                          <li>Cart Dropdown</li>
                          <li>Cart Side out</li>
                          <li>Cart Page</li>
                        </ul>
                      </Box>
                    </Box>
                  </Box>
                </Menu>

                <Button
                  sx={{
                    color: "black",
                    fontWeight: 500,
                    textTransform: "none",
                    "&:hover": { backgroundColor: "transparent" },
                  }}
                  onMouseEnter={(e) => handleOpenProduct(e)}
                  onMouseLeave={() => setProductAnchorEl(setProductAnchorEl)} // ✅ callback function
                >
                  Product
                  <MdKeyboardArrowDown />
                </Button>

                <Menu
                  anchorEl={productAnchorEl}
                  open={Boolean(productAnchorEl)}
                  onClose={() => setProductAnchorEl(null)}
                  // onMouseLeave={handleCloseProductMenu}
                  anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                  transformOrigin={{ vertical: "top", horizontal: "left" }}
                  MenuListProps={{
                    onMouseEnter: () => setProductAnchorEl(productAnchorEl),
                    onMouseLeave: () => setProductAnchorEl(null),
                  }}
                  PaperProps={{
                    sx: {
                      width: "100vw",
                      left: 0,
                      right: 0,
                      padding: "30px 80px",
                      backgroundColor: "white",
                      borderTop: "1px solid #eee",
                      boxShadow: "0 8px 24px rgba(0, 0, 0, 0.05)",
                    },
                  }}
                >
                  <Box className="product-mega-menu">
                    <button
                      className="mega-close-btn"
                      onClick={() => setProductAnchorEl(null)}
                    >
                      &times;
                    </button>
                    {/* Column 1 */}
                    <Box className="product-mega-column">
                      <h6 className="product-mega-title">New</h6>
                      <a href="#">Latest Drops</a>
                      <a href="#">Fall Collection</a>
                      <a href="#">Essentials</a>
                    </Box>
                    {/* Column 2 */}
                    <Box className="product-mega-column">
                      <h6 className="product-mega-title">Popular</h6>
                      <a href="#">Best Sellers</a>
                      <a href="#">Trending Now</a>
                      <a href="#">Summer Styles</a>
                    </Box>

                    {/* Column 3 */}
                    <Box className="product-mega-column">
                      <h6 className="product-mega-title">Categories</h6>
                      <a href="#">Dresses</a>
                      <a href="#">Jackets</a>
                      <a href="#">Shoes</a>
                    </Box>
                    {/* Column 4 with image */}
                    <Box className="product-mega-column mega-img-col">
                      <img
                        src={img1}
                        alt="Featured Look"
                        className="product-mega-img"
                      />

                      <Button
                        className="product-btn"
                        variant="contained"
                        sx={{
                          mt: 1,
                          backgroundColor: "#000",
                          "&:hover": { backgroundColor: "#444" },
                          borderRadius: 0,
                        }}
                      >
                        Shop Now
                      </Button>
                    </Box>
                  </Box>
                </Menu>

                <Button
                  onClick={() => histry.push("/Blog")}
                  sx={{ color: "black", fontWeight: 500 }}
                  onMouseEnter={(e) => handleOpenBlog(e)}
                  onMouseLeave={() => setBlogAnchorEl(setBlogAnchorEl)}
                >
                  Blog
                  <MdKeyboardArrowDown />
                </Button>

                <Menu
                  anchorEl={blogAnchorEl}
                  open={Boolean(blogAnchorEl)}
                  onClose={() => setBlogAnchorEl(null)}
                  anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                  transformOrigin={{ vertical: "top", horizontal: "left" }}
                  MenuListProps={{
                    onMouseEnter: () => setBlogAnchorEl(blogAnchorEl),
                    onMouseLeave: () => setBlogAnchorEl(null),
                  }}
                  PaperProps={{
                    sx: {
                      width: "100vw",
                      left: 0,
                      right: 0,
                      padding: "30px 80px",
                      backgroundColor: "white",
                      borderTop: "1px solid #eee",
                      boxShadow: "0 8px 24px rgba(0, 0, 0, 0.05)",
                    },
                  }}
                >
                  <Box className="mega-menu blog-mega-menu">
                    <button
                      className="mega-close-btn"
                      onClick={() => setBlogAnchorEl(null)}
                    >
                      &times;
                    </button>
                    <Box>
                      <h6>New</h6>
                      <div onClick={() => histry.push("/BagMain")}>Latest Drops</div>
                      <div>Fall Collection</div>
                      <div>Essentials</div>
                    </Box>
                    <Box>
                      <h6>Popular</h6>
                      <div>Best Sellers</div>
                      <div>Trending Now</div>
                      <div>Summer Styles</div>
                    </Box>
                    <Box>
                      <h6>Categories</h6>
                      <div>Dresses</div>
                      <div>Jackets</div>
                      <div>Shoes</div>
                    </Box>
                    <Box>
                      <h6>Featured</h6>
                      <div>Lookbook</div>
                      <div>Style Guide</div>
                      <div>Blog Posts</div>
                    </Box>
                  </Box>
                </Menu>

                <Button sx={{ color: "black", fontWeight: 500 }}>
                  Featured
                  <MdKeyboardArrowDown />
                </Button>
              </Box>
            </Container>
          </Box>
        )}

{/* ---------- MOBILE DRAWER ---------- */}
<Drawer
  anchor="right"
  open={drawerOpen}
  onClose={() => setDrawerOpen(false)}
 PaperProps={{
    component: motion.div, // Drawer Paper ko motion div bana diya
    initial: { x: 320, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: 320, opacity: 0 },
    transition: { type: "spring", stiffness: 120, damping: 20 },
    sx: {
      width: 320,
      background: "rgba(255,255,255,0.95)",
      backdropFilter: "blur(8px)",
      boxShadow: "0 12px 40px rgba(0,0,0,0.2)",
      borderLeft: "1px solid rgba(255,255,255,0.3)",
      borderTopLeftRadius: "20px",
      borderBottomLeftRadius: "20px",
      display: "flex",
      flexDirection: "column",
    },
  }}
>
  {/* Header */}
  <Box
    sx={{
    p: 3,
    borderBottom: "1px solid rgba(0,0,0,0.05)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "linear-gradient(90deg, #fff, #fdfdfd)",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
    flexShrink: 0,
    borderTopLeftRadius: "20px",
    }}
  >
    <Typography variant="h6" sx={{ fontWeight: 800, fontFamily: "serif", letterSpacing: 1 }}>
      Menu
    </Typography>
    <IconButton
      onClick={() => setDrawerOpen(false)}
      sx={{
         bgcolor: "#f5f5f5",
         transition: "all 0.3s ease",
        "&:hover": { bgcolor: "#d6336c", color: "#fff" },
      }}
    >
      <CloseIcon />
    </IconButton>
  </Box>

<Box sx={{ flexGrow: 1, overflowY: "auto", px: 1, py: 2 }}>
  <List sx={{ p: 0 }}>
      <motion.div
        initial={{ x: 40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
    {/* Home */}
    <ListItem
      button
      sx={{
          transition: "all 0.3s ease",
          borderRadius: "12px",
        "&:hover": { 
          backgroundColor: "rgba(255,217,223,0.2)",
          transform: "translateX(5px)",
          boxShadow: "0 4px 20px rgba(170,25,69,0.2)",
         },
        transition: "all 0.3s ease",
      }}
    >
      <HomeIcon sx={{ mr: 1, color: "#9C3940" }} />
      <ListItemText
        onClick={() => histry.push("/")}
        primary="Home"
        primaryTypographyProps={{ fontWeight: 600 }}
      />
    </ListItem>

    {/* -------- SHOP -------- */}
    <ListItem
      button
      onClick={() => setMobileMenu({ ...mobileMenu, shop: !mobileMenu.shop })}
       sx={{
    transition: "all 0.3s ease",
    borderRadius: "12px",
    "&:hover": {
      background: "rgba(255,217,223,0.2)",
      transform: "translateX(5px)",
      boxShadow: "0 4px 20px rgba(170,25,69,0.2)",
    },
  }}
    >
      <StorefrontIcon sx={{ mr: 1, color: "#AA1945" }} />
      <ListItemText primary="Shop" primaryTypographyProps={{ fontWeight: 600 }} />
      {mobileMenu.shop ? <ExpandLess /> : <ExpandMore />}
    </ListItem>

    <Collapse in={mobileMenu.shop} timeout="auto" unmountOnExit>
      <Box sx={{ pl: 3, pr: 2, py: 2 }}>
        <Grid container spacing={2}>
          {/* Left text */}
          <Grid item xs={7}>
            {Object.entries(shopMenu).map(([section, items]) => (
              <Box key={section} sx={{ mb: 2 }}>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: 700, mb: 1, color: "#111" }}
                >
                  {section}
                </Typography>
                {items.map((item, i) => (
                  <Typography
                    key={i}
                    variant="body2"
                    sx={{
                      pl: 1,
                      mb: 0.5,
                      cursor: "pointer",
                      color: "#555",
                      "&:hover": { color: "#d6336c" },
                    }}
                  >
                    {item}
                  </Typography>
                ))}
              </Box>
            ))}
          </Grid>

          {/* Right images */}
          <Grid item xs={5}>
            {[img1, img2].map((src, i) => (
              <Box
                key={i}
                sx={{
                  mb: 2,
                  borderRadius: "10px",
                  overflow: "scroll",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
                  "& img": {
                    transition: "transform 0.4s ease",
                  },
                  "&:hover img": {
                    transform: "scale(1.05)",
                  },
                }}
              >
                <img src={src} alt={`Shop Banner ${i + 1}`} width="100%" />
              </Box>
            ))}
          </Grid>
        </Grid>
      </Box>
    </Collapse>

    {/* -------- PRODUCT -------- */}
    <ListItem
      button
      onClick={() =>
        setMobileMenu({ ...mobileMenu, product: !mobileMenu.product })
      }
       sx={{
    transition: "all 0.3s ease",
    borderRadius: "12px",
    "&:hover": {
      background: "rgba(255,217,223,0.2)",
      transform: "translateX(5px)",
      boxShadow: "0 4px 20px rgba(170,25,69,0.2)",
    },
  }}
    >
      <CategoryIcon sx={{ mr: 1, color: "#9C3940" }} />
      <ListItemText
        primary="Product"
        primaryTypographyProps={{ fontWeight: 600 }}
      />
      {mobileMenu.product ? <ExpandLess /> : <ExpandMore />}
    </ListItem>

    <Collapse in={mobileMenu.product} timeout="auto" unmountOnExit>
      <Box sx={{ pl: 3, pr: 2, py: 2 }}>
        <Grid container spacing={2}>
          <Grid item xs={7}>
            {["New", "Popular", "Categories"].map((title, idx) => (
              <Box key={idx} sx={{ mb: 2 }}>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: 700, mb: 1, color: "#111" }}
                >
                  {title}
                </Typography>
                {["Option 1", "Option 2", "Option 3"].map((opt, i) => (
                  <Typography
                    key={i}
                    variant="body2"
                    sx={{
                      pl: 1,
                      mb: 0.5,
                      cursor: "pointer",
                      color: "#555",
                      "&:hover": { color: "#d6336c" },
                    }}
                  >
                    {opt}
                  </Typography>
                ))}
              </Box>
            ))}
          </Grid>
          <Grid item xs={5}>
            <Box
              sx={{
                borderRadius: "10px",
                overflow: "scroll",
                mb: 2,
                boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
                "& img": { transition: "transform 0.4s ease" },
                "&:hover img": { transform: "scale(1.05)" },
              }}
            >
              <img src={img1} alt="Featured Look" width="100%" />
            </Box>
            <Button
              variant="contained"
              fullWidth
              sx={{
                bgcolor: "#000",
                borderRadius: "25px",
                textTransform: "uppercase",
                fontWeight: 600,
                fontSize: "13px",
                py: 1,
                "&:hover": { bgcolor: "#d6336c" },
              }}
            >
              Shop Now
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Collapse>

    {/* -------- BLOG -------- */}
    <ListItem
      button
      onClick={() => setMobileMenu({ ...mobileMenu, blog: !mobileMenu.blog })}
       sx={{
    transition: "all 0.3s ease",
    borderRadius: "12px",
    "&:hover": {
      background: "rgba(255,217,223,0.2)",
      transform: "translateX(5px)",
      boxShadow: "0 4px 20px rgba(170,25,69,0.2)",
    },
  }}
    >
      <ArticleIcon sx={{ mr: 1, color: "#AA1945" }} />
      <ListItemText
        primary="Blog"
        primaryTypographyProps={{ fontWeight: 600 }}
      />
      {mobileMenu.blog ? <ExpandLess /> : <ExpandMore />}
    </ListItem>

    <Collapse in={mobileMenu.blog} timeout="auto" unmountOnExit>
      <Box sx={{ pl: 3, pr: 2, py: 2 }}>
        <Grid container spacing={2}>
          <Grid item xs={7}>
            {["New", "Popular", "Categories", "Featured"].map((title, idx) => (
              <Box key={idx} sx={{ mb: 2 }}>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: 700, mb: 1, color: "#111" }}
                >
                  {title}
                </Typography>
                {["Post 1", "Post 2", "Post 3"].map((opt, i) => (
                  <Typography
                    key={i}
                    variant="body2"
                    sx={{
                      pl: 1,
                      mb: 0.5,
                      cursor: "pointer",
                      color: "#555",
                      "&:hover": { color: "#d6336c" },
                    }}
                  >
                    {opt}
                  </Typography>
                ))}
              </Box>
            ))}
          </Grid>
          <Grid item xs={5}>
            {[img2, img1].map((src, i) => (
              <Box
                key={i}
                sx={{
    mb: 2,
    borderRadius: "15px",
    overflow: "hidden",
    boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
    transition: "all 0.5s ease",
    "& img": {
      transition: "transform 0.5s ease",
    },
    "&:hover img": {
      transform: "scale(1.08) rotate(0.5deg)",
    },
  }}
              >
                <img src={src} alt={`Blog Banner ${i + 1}`} width="100%" />
              </Box>
            ))}
          </Grid>
        </Grid>
      </Box>
    </Collapse>

    {/* Featured link */}
    <Divider sx={{ my: 2 }} />
    <ListItem
      button
       sx={{
    transition: "all 0.3s ease",
    borderRadius: "12px",
    "&:hover": {
      background: "rgba(255,217,223,0.2)",
      transform: "translateX(5px)",
      boxShadow: "0 4px 20px rgba(170,25,69,0.2)",
    },
  }}
    >
      <StarIcon sx={{ mr: 1, color: "#9C3940" }} />
      <ListItemText
        primary="Featured"
        primaryTypographyProps={{ fontWeight: 600 }}
      />
    </ListItem>
    </motion.div>
  </List>
  </Box>
</Drawer>



      </AppBar>
      {/* Login Modal */}
      <LoginModal open={openLogin} onClose={() => setOpenLogin(false)} />
    </>
  );
};

export default Navbar;
