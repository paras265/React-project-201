import React from "react";
import { useParams, useHistory } from "react-router-dom";
import { Breadcrumb } from "antd";

// Import all your category components
import Shoes from "./shoes/Shoes";
import HandBags from "./bags/HandBags";
import Jewelery from "./jewelry/Jewelery";
import Glasses from "./glasses/Glasses";
import Watches from "./watches/Watches";
import Makeup from "./makeup/Makeup";
import MensFashion from "./mensfashion/MensFashion";
import WomensFashion from "./womensfashion/WomensFashion";
import ChildrensWear from "./kidsfashion/ChildrensWear";

const CategoryPage = () => {
  const { title } = useParams();   // yaha se /category/:title ka naam milega
  const history = useHistory();

  // function for navigation
  const handleNavigate = (path) => {
    history.push(path);
  };

  const renderCategory = () => {
    switch (title.toLowerCase()) {
      case "shoes":
        return <Shoes />;
      case "handbags":
        return <HandBags />;
      case "jewelery":
        return <Jewelery />;
      case "glasses":
        return <Glasses />;
      case "watches":
        return <Watches />;
      case "makeup":
        return <Makeup />;
      case "men's fashion":
        return <MensFashion />;
      case "women's fashion":
        return <WomensFashion />;
      case "children's wear":
        return <ChildrensWear />;
      default:
        return <h2 style={{ textAlign: "center", margin: "50px" }}>Category Not Found</h2>;
    }
  };

  return (
    <div>
      {/* Breadcrumb Section */}
      <Breadcrumb style={{ margin: "20px" }}>
        <Breadcrumb.Item onClick={() => handleNavigate("/")}>Home</Breadcrumb.Item>
        <Breadcrumb.Item onClick={() => handleNavigate("/Blog")}>Blog</Breadcrumb.Item>
        <Breadcrumb.Item>{title}</Breadcrumb.Item>
      </Breadcrumb>

      {/* Render selected category */}
      {renderCategory()}
    </div>
  );
};

export default CategoryPage;
