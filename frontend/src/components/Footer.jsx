// import React from 'react'
// import { assets } from '../assets/assets'

// const Footer = () => {
//   return (
//     <div>
//       <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
//         <div>
//           <h2 className="text-6xl font-extrabold bg-gradient-to-r from-black to-pink-300 bg-clip-text text-transparent inline-block">
//   Outfique
// </h2>

//             <p className='w-full md:w-2/3 text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis nobis quam quia molestias dolorum dicta, voluptate dolor officiis ab magni facere quaerat tenetur, sequi fuga.</p>
//         </div>
//         <div>
//             <p className='text-xl font-medium mb-5'>COMPANY</p>
//             <ul className='flex flex-col gap-1 text-gray-600'>
//                 <li>Home</li>
//                 <li>About us</li>
//                 <li>Delivery</li>
//                 <li>Privacy Policy</li>
//             </ul>
//         </div>
//         <div>
//             <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
//             <ul className='flex flex-col gap-1 text-gray-600'>
//                 <li>+1-212-456-7890</li>
//                 <li>info@company.com</li>
//             </ul>
//         </div>
//         <div>
//             <hr />
//             <p className='py-5 text-sm text-center'>Copyright 2024@Outfique.com - All rights reserved.</p>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Footer;

import React from 'react'

const Footer = () => {
  return (
    <div className="bg-gradient-to-r from-black via-gray-900 to-pink-200 text-white py-16 px-6 sm:px-20">
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 text-sm">
        {/* Brand Section */}
        <div>
          <h2 className="text-6xl font-extrabold bg-gradient-to-r from-pink-300 to-white bg-clip-text text-transparent inline-block">
            Outfique
          </h2>
          <p className="w-full md:w-2/3 text-gray-300 mt-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis nobis quam quia molestias dolorum dicta, voluptate dolor officiis ab magni facere quaerat tenetur, sequi fuga.
          </p>
        </div>

        {/* Company Links */}
        <div>
          <p className="text-xl font-medium mb-5 text-pink-300">COMPANY</p>
          <ul className="flex flex-col gap-1 text-gray-300">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">About us</li>
            <li className="hover:text-white cursor-pointer">Delivery</li>
            <li className="hover:text-white cursor-pointer">Privacy Policy</li>
          </ul>
        </div>

        {/* Contact Section */}
        <div>
          <p className="text-xl font-medium mb-5 text-pink-300">GET IN TOUCH</p>
          <ul className="flex flex-col gap-1 text-gray-300">
            <li>+1-999-999-9999</li>
            <li>info@outfique.com</li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-12 border-t border-gray-600 pt-6 text-center text-gray-400 text-sm">
        Copyright 2025 © Outfique.com - All rights reserved.
      </div>
    </div>
  )
}

export default Footer
