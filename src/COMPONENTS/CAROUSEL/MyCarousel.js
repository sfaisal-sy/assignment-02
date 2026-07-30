import React from 'react';
import { Carousel } from 'antd';
import './MyCarousel.css'
import img1 from '../../IMAGES/CAROUSEL-IMAGES/img-1.webp'
import img2 from '../../IMAGES/CAROUSEL-IMAGES/img-2.webp'
import img3 from '../../IMAGES/CAROUSEL-IMAGES/img-3.webp'

// const contentStyle = {
//   margin: 0,
//   height: '360px',
//   color: '#fff',
//   lineHeight: '160px',
//   textAlign: 'center',
//   background: '#364d79',
// };
const MyCarousel = () => (
  <Carousel autoplay>
    <div>
      
        <img src={img1} alt="image1" className="carousel-img" />
    </div>
    <div>
        <img src={img2} alt="image1" className="carousel-img" />
      
    </div>
    <div>
        <img src={img3} alt="image1" className="carousel-img" />
      
    </div>
    
  </Carousel>
);
export default MyCarousel;