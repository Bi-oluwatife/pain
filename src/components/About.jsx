import React from 'react'
import abtsec from '../assets/abtsec.png';
import abtxt from '../assets/abtxt.png';
import abtbtn from '../assets/abtbtn.png';
import abtbg from '../assets/abtbg.png';
import mobabtbg from '../assets/mobabtbg.png';


function About() {
  return (
    <div className='abtsection relative flex flex-col justify-center items-center lg:min-h-screen '>
      <img src={mobabtbg} alt="" className='lg:hidden mt-[5vw] w-[95vw]' />
      <img src={abtbg} alt="" className='hidden lg:block mt-[5vw] w-[95vw]' />
      <div className='flex flex-col justify-center items-center absolute top-[10vw]'>
        <img src={abtsec} alt="" className='w-[70vw] lg:w-[30vw]' />
        <img src={abtxt} alt="" className='w-[60vw] lg:w-[30vw]' />
        <a href=""><img src={abtbtn} alt="" className='w-[50vw] lg:w-[30vw]' /></a>
      </div>

    </div>
    
  )
}

export default About