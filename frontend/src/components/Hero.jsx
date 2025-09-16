// import React from 'react' 
import { assets } from '../assets/assets'
// const Hero = () => { 
//     return ( 
//         <div className='flex flex-col sm:flex-row border border-gray-400'> 
//             {/* Hero Left Side */} 
//             <div className='w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0'> 
//                 <div className='text-[#414141]'> 
//                     <div className='flex items-center gap-2'> 
//                         <p className='w-8 md:w-11 h-[2px] bg-[#414141]'></p> 
//                         <p className='font-medium text-sm md:text-base'>OUR BESTSELLERS</p> 
//                     </div> 
//                     <h1 className='prata-regular text-3xl sm:py-3 lg:text-5xl leading-relaxed'>Latest Arrivals</h1>
//                     <div className='flex items-center gap-2'>
//                         <p className='font-semibold text-sm md:text-base'>SHOP NOW</p>
//                         <p className='w-8 md:w-11 h-[1px] bg-[#414141]'></p>
//                     </div>
//                 </div> 
//             </div> 
//             {/* Hero Right Side */}
            // <img className='w-full sm:w-1/2' src={assets.hero_img} alt="" />
//         </div> 
//     ) 
// } 
// export default Hero

import React from 'react'

const Hero = () => {
  return (
    <div className="flex flex-col sm:flex-row border border-gray-200 bg-gradient-to-r from-black via-gray-900 to-pink-200">
      {/* Hero Left Side */}
      <div className="w-full sm:w-1/2 flex items-center justify-center py-12 px-6 sm:py-0">
        <div className="text-white max-w-lg">
          {/* Tagline */}
          <div className="flex items-center gap-3">
            <p className="w-10 md:w-14 h-[2px] bg-pink-300"></p>
            <p className="font-semibold text-sm md:text-base text-pink-300 tracking-widest">
              NEW COLLECTION
            </p>
          </div>

          {/* Heading */}
          <h1 className="prata-regular text-4xl sm:py-4 lg:text-6xl leading-snug bg-gradient-to-r from-pink-300 to-white bg-clip-text text-transparent font-extrabold">
            Unveil Your Style
          </h1>

          {/* Subheading */}
          <p className="text-gray-300 mt-3 mb-6 text-base md:text-lg">
            Discover our exclusive arrivals crafted for men, women, and kids.
            Elegance meets comfort with Outfique.
          </p>

          {/* CTA */}
          <div className="flex items-center gap-3 cursor-pointer group">
            <p className="font-bold text-lg md:text-xl text-pink-300 group-hover:text-white transition">
              SHOP NOW
            </p>
            <p className="w-10 md:w-14 h-[2px] bg-pink-300 group-hover:bg-white transition"></p>
          </div>
        </div>
      </div>

      {/* Hero Right Side (Image) */}
     <img
  className="w-full sm:w-1/2 object-cover"
src={assets.hero_img} 
 alt="Hero Banner"
/>

    </div>
  )
}

export default Hero
