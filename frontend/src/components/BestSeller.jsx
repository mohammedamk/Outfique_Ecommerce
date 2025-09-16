// import React, {useContext, useEffect, useState} from 'react'
// import { ShopContext } from '../context/ShopContext';
// import Title from './Title';
// import ProductItem from './ProductItem';

// const BestSeller = () => {
//     const {products} = useContext (ShopContext); 
//     const [bestSeller, setBestSeller] = useState([]); 
//     useEffect(()=>{ 
//         const bestProduct = products.filter((item)=>(item.bestseller)); 
//         setBestSeller (bestProduct.slice(0,5)) 
//     }, [products]) 
//   return (
//     <div className='my-10'>
//       <div className='text-center text-3xl py-8'>
//         <Title text1={'BEST'} text2={'SELLERS'}/>
//         <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
//         Lorem ipsum dolor sit, amet consectetur adipisicing elit. Explicabo, alias vel nesciunt laudantium perspiciatis atque nihil quos error placeat reprehenderit!</p>
//       </div>
//       <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
//         {bestSeller.map((item, index) => (
//             <ProductItem key={index} id={item._id} image={item.images} name={item.name} price={item.price} />
//         ))}
//       </div>
//     </div>
//   )
// }

// export default BestSeller

import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

const BestSeller = () => {
  const { products } = useContext(ShopContext);
  const [bestSeller, setBestSeller] = useState([]);

  useEffect(() => {
    const bestProduct = products.filter((item) => item.bestseller);
    setBestSeller(bestProduct.slice(0, 5));
  }, [products]);

  return (
    <div className="my-10 bg-gradient-to-r from-black via-gray-900 to-pink-200 py-10 px-4 sm:px-8">
      {/* Section Title */}
      <div className="text-center py-6">
        <h2 className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-pink-300 to-white bg-clip-text text-transparent">
          BEST SELLERS
        </h2>
        <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-300 mt-2">
          Discover our top-selling favorites for men, women, and kids. Trendy, comfortable, and perfect for every occasion.
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
        {bestSeller.map((item, index) => (
          <div
            key={index}
            className="bg-black rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition duration-300 cursor-pointer"
          >
            {/* Use first image of the array */}
            <ProductItem
              id={item._id}
              image={item.images}
              name={item.name}
              price={item.price}
            />
            <div className="p-2 bg-gradient-to-r from-black via-gray-900 to-pink-200 text-center">
              <p className="text-sm text-pink-300 font-semibold">{item.name}</p>
              <p className="text-xs text-white">${item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BestSeller;

