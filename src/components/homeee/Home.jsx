import React from 'react'
import DealsOfWeek from './DealsOfWeek';
import Hero from "./hero/Hero";
import ProductList from './image cards/ProductList';
import HeroCard from "./diffrentheight cards/HeroCard";
import MainFile from "./fashion brands/MainFile";
import ModlProductList from "./modallist/ModlProductList";
import ThreeImg from "./three imgs/ThreeImg";
import FiveImgs from "./five imgs/FiveImgs";
import TopRatedSection from './top rated section/TopRatedSection';


const Home = () => {
  return (
    <div>
        <Hero></Hero>
      <DealsOfWeek/>
      <ProductList/>
      <HeroCard/>
      <MainFile/>
      <ThreeImg/>
      <ModlProductList/>
      <FiveImgs/>
      <TopRatedSection/>
      
     
      
    </div>
  )
}

export default Home
