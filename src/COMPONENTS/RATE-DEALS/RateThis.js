import React from 'react';
import { Rate } from 'antd';
import './RateThis.css'
const RateThis = () =>  (
    <>
    <div className='ratethis'>

    
    <Rate allowHalf defaultValue={2.5} />;
    </div>
    
    </>

);
export default RateThis;