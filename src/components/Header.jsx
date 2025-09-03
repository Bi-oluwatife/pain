import React from 'react'
import logo from '../assets/logo.png';
import navbar from '../assets/navbar.png';
import hdpain from '../assets/hdpain.png';
import hdtiktok from '../assets/hdtiktok.png';
import x from '../assets/x.png';
import home from '../assets/home.png';
import about from '../assets/about.png';
import token from '../assets/token.png';
import soc from '../assets/soc.png';


function Header() {
  return (
    <div className='relative flex flex-row justify-center items-center gap-x-[2vw]'>
      <img src={logo} alt="" className='w-[10vw]'/>
      <img src={hdpain} alt="" className='w-[10vw]'/>
      <img src={navbar} alt="" className='w-[45vw]'/>
      <a href=""><img src={hdtiktok} alt="" className='w-[10vw]'/></a>
      <a href=""><img src={x} alt="" className='w-[10vw]'/></a>

      {/* <div className='flex flex-row justify-center items-center gap-x-[2vw] absolute'>
        <a href=""><img src={home} alt="" /></a>
        <a href=""><img src={about} alt="" /></a>
        <a href=""><img src={token} alt="" /></a>
        <a href=""><img src={soc} alt="" /></a>
      </div> */}
    </div>
    
  )
}

export default Header