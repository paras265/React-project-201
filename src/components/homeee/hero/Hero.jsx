import Carousel from 'react-bootstrap/Carousel';
// import ExampleCarouselImage from 'components/ExampleCarouselImage';
import img1 from './assets/slider-1.webp'
import img2 from './assets/slider-2.webp';
import img3 from './assets/slider-3.webp';
import './hero.css'



function Hero() {
  return (
  
      <Carousel className='carousal-main-container'>
      <Carousel.Item>
        {/* <ExampleCarouselImage text="First slide" /> */}
        <img className='carousal-img d-block w-100' src={img1} alt="slide 1" />
        {/* <div className='carousal-captions'>
          <h3>Find your fashion voice</h3>
          <p>Strolling around the city</p>
          <button className='hero-btn' >Explore now</button>
        </div> */}
      </Carousel.Item>
      <Carousel.Item>
        {/* <ExampleCarouselImage text="Second slide" /> */}
        <img className='carousal-img d-block w-100' src={img2} alt="slide 2" />
        {/* <div className='carousal-captions'>
          <p>Jumpsuits & Rompers</p>
          <h3>Street wear on high fashion</h3>
          <button className='hero-btn' >Explore now</button>
        </div> */}
      </Carousel.Item>
      <Carousel.Item>
        {/* <ExampleCarouselImage text="Third slide" /> */}
        <img className='carousal-img d-block w-100' src={img3} alt="slide 3" />
      
        {/* <div className='carousal-captions'>
           <p>
            Strolling around thdiv
            </p>
          <h3>Mixing & Matching Patterns</h3>
          <button className='hero-btn' >Explore now</button>
        </div> */}
      </Carousel.Item>
    </Carousel>
  
  );
}

export default Hero;