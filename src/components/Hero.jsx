import React from 'react'
import { assets } from '../assets/assets.js'

const Hero = () => {
  return (
    <div className='flex flex-col h-130 sm:flex-row border border-[#0A400C] '>
      {/* Left side */}
      <img className='w-full sm:w-1/2 ' src={assets.gazania1} alt="gazani-image" />
      
      {/* Right side */}
      <div className="flex flex-col items-center justify-center w-full sm:w-1/2 py-10 sm:py-10 bg-[#0A400C]">
        <div className='flex items-center gap-2 py-2'>
          <hr className='w-20 text-[#DCD0A8]'/>
          <p className=' miniver-regular text-[#DCD0A8]'>OUR BESTSELLERS</p>
        </div>

        <p className='text-4xl  lg:text-5xl miniver-regular text-[#DCD0A8]'>Latest Arrivals</p>

        <div className='flex items-center gap-2 py-3'>
          <p className='text-2xl lg:text-3xl miniver-regular text-[#DCD0A8]'>SHOP NOW</p>
          <hr className='w-10 text-[#DCD0A8]'/>
        </div>
      </div>
      
    </div>
  )
}

export default Hero
