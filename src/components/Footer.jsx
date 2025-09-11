import React from 'react'
import socials from '../assets/socials.png';
import tiktok from '../assets/tiktok.png';
import fotx from '../assets/fotx.png';


function Footer() {
  return (
    <div className='flex flex-col justify-center items-center mt-0 mb-[20vw] fotsect p-0 m-0'>
      <div className='flex flex-col justify-center items-center -ml-[35vw]'>
        <img src={socials} alt="" className='w-[30vw] mt-[20vw]'/>
        <div className='flex flex-row justify-center items-center gap-x-[5vw] mb-[20vw]'>
          <a href=""><img src={tiktok} alt="" className='w-[15vw]' /></a>
          <a href=""><img src={fotx} alt="" className='w-[15vw]' /></a>
        </div>
      </div>
      
    </div>
  )
}

export default Footer