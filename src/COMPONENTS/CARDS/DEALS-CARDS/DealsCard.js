import React from 'react';
import { Card } from 'antd';
import './DealsCard.css'
import superiorImg from '../../../IMAGES/DEALS-CARD-IMAGES/superior.webp'
import deluxeImg from '../../../IMAGES/DEALS-CARD-IMAGES/deluxe.webp'
import vipImg from '../../../IMAGES/DEALS-CARD-IMAGES/vip.webp'
import bbqImg from '../../../IMAGES/DEALS-CARD-IMAGES/bbq.webp'
import DealsBtn from '../../BUTTONS/DEALS-BTN/DealsBtn';
import RateThis from '../../RATE-DEALS/RateThis';




const DealsCard = () => (
  
  <>
     <div className='heading'>
        <h1>Our Deals</h1>
        
     </div>

     <div className='dealsdiv'>

  <Card
    className='dealscard'
    hoverable
    variant="borderless"
    style={{ width: 240, }}
    cover={
      <img
      draggable={false}
      alt="soupImage"
      src={superiorImg} 
      />
      
    }
    >
        <h3>SUPERIOR DEAL</h3>
        <p>RS 1,750</p>   
        <DealsBtn />        
        <RateThis />
   </Card>



  <Card
    className='dealscard'
    hoverable
    variant="borderless"
    style={{ width: 240 }}
    cover={
      <img
      draggable={false}
      alt="soupImage"
      src={deluxeImg} 
      />
    }
    >
        <h3>DELUXE DEAL</h3>
        <p>RS 2,150</p>   
        <DealsBtn />
        <RateThis />

   </Card>
  <Card
    className='dealscard'
    hoverable
    variant="borderless"
    style={{ width: 240 }}
    cover={
      <img
      draggable={false}
      alt="soupImage"
      src={vipImg} 
      />
    }        
    >
        <h3>VIP DEAL</h3>
        <p>RS 2,390</p>   
        <DealsBtn />
        <RateThis />

    
   </Card>
  <Card
    className='dealscard'
    hoverable
    variant="borderless"
    style={{ width: 240 }}
    cover={
      <img
      draggable={false}
      alt="soupImage"
      src={bbqImg} 
      />
    }
    >
        <h3>B.B.Q DEAL</h3>
        <p>RS 2,290</p>   
        <DealsBtn />
        <RateThis />

   </Card>
  </div>
</>

);
export default DealsCard;