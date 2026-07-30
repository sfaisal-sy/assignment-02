import React from 'react';
import { Flex, Layout } from 'antd';
import QrcodeDeals from '../QRCODE-DEALS/QrcodeDeals';
const {Footer } = Layout;

const footerStyle = {
  textAlign: 'center',
  color: '#fff',
  backgroundColor: '#1f262e',
  border: '2px solid black',
};
const layoutStyle = {
  borderRadius: 8,
  overflow: 'hidden',
  width: '100%',
};

const Myfooter = () => (
  <Flex gap="medium" wrap>
    <Layout style={layoutStyle}>
      <Footer style={footerStyle}>

        <dive className='contactus'>
            <p>
                
Contact Us
<br />

    Head office Address
    Foodconsults (Pvt) Ltd

    23-Usman Block, New GardenTown, Lahore, Pakistan
    Head office number
    +92 42 358 509 31
    +92 42 358 509 30
    Email Address
    snpfood@brain.net.pk
    Free delivery number
    +92 42 111 100 678
    +92 03 111 444 610


            </p>
        </dive>
        
        <QrcodeDeals / >
        
        
        </Footer>
    </Layout>

  </Flex>
);
export default Myfooter;