import React, { useState } from "react";
import { BottomNavigation, BottomNavigationAction, Paper } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import StorefrontIcon from "@mui/icons-material/Storefront";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ArticleIcon from "@mui/icons-material/Article";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useHistory, useLocation } from "react-router-dom"; 
import './mobilebottomnavbar.css';
// import { useState } from "react";
import LoginModal from "./login sign up/LoginModal";

export default function MobileBottomNavbar() {
     const history = useHistory();  // ✅ v5 navigation hook
     const location = useLocation(); // ✅ Detect current route
       const [openLogin, setOpenLogin] = useState(false);
     

  // Only show on <= 992px
  const isMobile = useMediaQuery("(max-width:992px)");

    const currentTab = () => {
    if (location.pathname === "/") return 0;
    if (location.pathname === "/ShoMain") return 1;
    // if (location.pathname === "/LoginModal") return 2;
    if (location.pathname === "/wishlist") return 3;
    return 0;
  };

  const [value, setValue] = React.useState(currentTab);


  if (!isMobile) return null;

    const handleChange = (event, newValue) => {
    setValue(newValue);

    // Navigate based on tab index
    if (newValue === 0) history.push("/");
    if (newValue === 1) history.push("/ShopMain");
    if (newValue === 2) history.push("/LoginModal");
    if (newValue === 3) history.push("/wishlist");
    if (newValue === 4) history.push("/Blog");
  };

  return (
    <Paper className="bottom-nav"
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1200,
      }}
      elevation={3}
    >
      <BottomNavigation
        value={value}
        onChange={handleChange} 
        showLabels
      >
        <BottomNavigationAction label="Home" icon={<HomeIcon />} />
        <BottomNavigationAction label="Shop" icon={<StorefrontIcon />} />
        <BottomNavigationAction label="Account"  onClick={() => setOpenLogin(true)} icon={<AccountCircleIcon />} />
        <BottomNavigationAction label="Wishlist" icon={<FavoriteBorderIcon />} />
        <BottomNavigationAction label="Blog" icon={<ArticleIcon />} />

      </BottomNavigation>
      <LoginModal open={openLogin} onClose={() => setOpenLogin(false)} />
    </Paper>
  );
}
