import React from 'react'
import heropain from '../assets/heropain.png';
import herobg from '../assets/herobg.png';
import caheadr from '../assets/caheadr.png';
import ca from '../assets/ca.png';
import herothing from '../assets/herothing.png';
import Header from './Header.jsx'


function Hero() {
  return (
    <div className='he flex flex-col justify-center items-center lg:min-h-screen'>
      <Header/>
      {/* <img src={herothing} alt="" className='w-[90vw] -mt-[2vw]'/> */}

      <div className='flex flex-col justify-center items-center mt-[5vw] '>
        
        <img src={heropain} alt="" className='w-[50vw] '/>
        <img src={caheadr} alt="" className='w-[30vw]  '/>
        <img src={ca} alt="" className='w-[95vw] mt-[5vw] '/>
      </div>
      
      
    </div>
  )
}

export default Hero