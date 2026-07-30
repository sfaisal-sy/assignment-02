import React from 'react';
import { Card } from 'antd';
import './CategoryCard.css'
import soupImg from '../../../IMAGES/CATEGORY-CARD-IMAGES/soup.webp'
import sandwhichImg from '../../../IMAGES/CATEGORY-CARD-IMAGES/sandwhich.webp'
import burgerImg from '../../../IMAGES/CATEGORY-CARD-IMAGES/burger.webp'
import chinesImg from '../../../IMAGES/CATEGORY-CARD-IMAGES/chinese.webp'




const CategoryCard = () => (
  
  <>
     <div className='heading'>
        <h1>Chose by Category</h1>
              
        
     </div>

     <div className='carddiv'>

  <Card
    className='categorycard'

    hoverable
    variant="borderless"
    style={{ width: 240 }}
    cover={
      <img
      draggable={false}
      alt="soupImage"
      src={soupImg} 
      />
    }
    >
   <p>Our Signature Soups</p>
    
   </Card>
  <Card
    className='categorycard'
    hoverable
    variant="borderless"
    style={{ width: 240 }}
    cover={
      <img
      draggable={false}
      alt="soupImage"
      src={sandwhichImg} 
      />
    }
    >
      <p>Sandwiches</p>
   </Card>
  <Card
    className='categorycard'
    hoverable
    variant="borderless"
    style={{ width: 240 }}
    cover={
      <img
      draggable={false}
      alt="soupImage"
      src={burgerImg} 
      />
    }
    >
    <p>Our Famous Burgers</p>
   </Card>
  <Card
    className='categorycard'
    hoverable
    variant="borderless"
    style={{ width: 240 }}
    cover={
      <img
      draggable={false}
      alt="soupImage"
      src={chinesImg} 
      />
    }
    >
      <p>Chinese</p>
   </Card>
  </div>
</>

);
export default CategoryCard;