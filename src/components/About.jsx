import React from 'react'
import abtsec from '../assets/abtsec.png';
import abtxt from '../assets/abtxt.png';
import abtbtn from '../assets/abtbtn.png';
import abtbg from '../assets/abtbg.png';
import teddy from '../assets/teddy.png';


function About() {
  return (
    <div className='abtsection relative flex flex-col justify-center items-center lg:min-h-screen '>
      <img src={abtbg} alt="" className='mt-[5vw] w-[95vw]' />
      <div className='flex flex-col justify-center items-center absolute top-[10vw]'>
        <img src={abtsec} alt="" className='w-[30vw]' />
        <img src={abtxt} alt="" className='w-[30vw]' />
        <a href=""><img src={abtbtn} alt="" className='w-[30vw]' /></a>
      </div>

    </div>
    
  )
}

export default About