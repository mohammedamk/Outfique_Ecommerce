// import React from 'react'
// import { assets } from '../assets/assets'

// const OurPolicy = () => {
//   return (
//     <div className='flex flex-col sm:flex-row justify-around gap-12 sm:gap-2 text-center py-20 text-xs sm:text-sm md:text-base text-gray-700'>
//         <div>
//             <img src={assets.exchange_icon} className='w-12 m-auto mb-5' alt="" />
//             <p className='font-semibold'>Easy Exchange Policy</p>
//             <p className='text-gray-400'>We offer hassle free exchange policy</p>
//         </div>
//         <div>
//             <img src={assets.quality_icon} className='w-12 m-auto mb-5' alt="" />
//             <p className='font-semibold'>Easy Exchange Policy</p>
//             <p className='text-gray-400'>We offer hassle free exchange policy</p>
//         </div>
//         <div>
//             <img src={assets.support_img} className='w-12 m-auto mb-5' alt="" />
//             <p className='font-semibold'>Easy Exchange Policy</p>
//             <p className='text-gray-400'>We offer hassle free exchange policy</p>
//         </div>
//     </div>
//   )
// }

// export default OurPolicy
import React from 'react';
import { assets } from '../assets/assets';

const OurPolicy = () => {
  return (
    <div className="flex flex-col sm:flex-row justify-around gap-12 sm:gap-4 text-center py-20 px-4 sm:px-8 bg-gradient-to-r from-black via-gray-900 to-pink-200 text-gray-100">
      {/* Policy 1 */}
      <div className="flex flex-col items-center gap-2">
<img src={assets.exchange_icon} className="w-12 h-12 mb-3 text-white  bg-white " alt="Exchange Icon" />
        <p className="font-semibold text-pink-300 text-lg">Easy Exchange Policy</p>
        <p className="text-gray-300 text-sm sm:text-base">We offer hassle-free exchange policy</p>
      </div>

      {/* Policy 2 */}
      <div className="flex flex-col items-center gap-2">
        <img src={assets.quality_icon} className="w-12 h-12 mb-3" alt="Quality Icon" />
        <p className="font-semibold text-pink-300 text-lg">Quality Assurance</p>
        <p className="text-gray-300 text-sm sm:text-base">Top quality products guaranteed</p>
      </div>

      {/* Policy 3 */}
      <div className="flex flex-col items-center gap-2">
        <img src={assets.support_img} className="w-12 h-12 mb-3" alt="Support Icon" />
        <p className="font-semibold text-pink-300 text-lg">24/7 Support</p>
        <p className="text-gray-300 text-sm sm:text-base">We provide round-the-clock assistance</p>
      </div>
    </div>
  );
};

export default OurPolicy;
