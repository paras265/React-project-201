import "antd/dist/reset.css"; // AntD styles (for Ant Design v5)
import Navbar from "./components/navbar/Navbar";
import "bootstrap/dist/css/bootstrap.min.css";
import Home from "./components/homeee/Home";
import FooterFile from "./components/footer/FooterFile";
import {BrowserRouter as Router, Switch, Route} from 'react-router-dom/cjs/react-router-dom.min';

import Blog from "./components/blog folder/Blog";
import ShopMain from './components/shop folder/ShopMain';

//blog link pages.
import BagMain from './components/blog links/BagMain';

import "./App.css";
import MobileBottomNavbar from "./components/MobileBottomNavbar";
import SidebarOffer from './components/SidebarOffer/SidebarOffer';

// new
import CategoryPage from "./components/blog links/CategoryPage";

function App() {

   return (
    <div className="App">
      <Router>
        <SidebarOffer/>
      <Navbar></Navbar>
        <Switch>
          <Route exact path='/'>
            <Home></Home>
          </Route>
          <Route exact path='/Blog'>
            <Blog></Blog>
          </Route>
           <Route exact path='/ShopMain'>
            <ShopMain></ShopMain>
          </Route>
          <Route exact path='/BagMain'>
            <BagMain></BagMain>
          </Route>
           <Route path="/category/:title">
            <CategoryPage />         
          </Route>
        </Switch>
      <FooterFile/>
      <MobileBottomNavbar/>
      </Router>   

  
    </div>
  );
}
export default App;


