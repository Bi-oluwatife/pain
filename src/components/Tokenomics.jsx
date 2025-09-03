import React from 'react'
import toks from '../assets/toks.png';
import toksboard from '../assets/toksboard.png';
import totsup from '../assets/totsup.png';
import tax from '../assets/tax.png';
import tokpain from '../assets/tokpain.png';


function Tokenomics() {
  return (
    <div className='relative flex flex-col justify-center items-center toksect'>
      <img src={toksboard} alt="" />
      <div className='flex flex-col justify-center items-center absolute top-[13vw]'>
        <img src={toks} alt="" className='w-[60vw]' />
        <img src={totsup} alt="" className='w-[30vw] mt-[5vw] -ml-[37vw]' />
        <img src={tax} alt="" className='w-[16vw] mt-[2vw] -mr-[50vw]' />
        <img src={tokpain} alt="" className='w-[25vw] mt-[5vw] ' />
      </div> 
    </div>
  )
}

export default Tokenomics