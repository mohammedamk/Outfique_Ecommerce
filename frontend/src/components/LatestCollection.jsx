// import React, { useContext, useEffect, useState } from 'react';
// import { ShopContext } from '../context/ShopContext';
// import Title from './Title';
// import ProductItem from './ProductItem';

// const LatestCollection = () => {
//   const { products } = useContext(ShopContext); // Only accessing the necessary value
//   const [latestProducts, setLatestProducts] = useState([]);

//   useEffect(() => {
//     setLatestProducts(products.slice(0, 10));
//   }, [products]); // Ensure that you re-fetch products if they change

//   return (
//     <div className='my-10'>
//       <div className='text-center py-8 text-3xl'>
//         <Title text1={'LATEST'} text2={'COLLECTIONS'} />
//         <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
//           Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta ad pariatur dolores ea voluptas placeat nulla eum repudiandae deserunt libero.
//         </p>
//       </div>
//       {/* Rendering products */}
//       <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
//         {latestProducts.map((item, index) => (
//           <ProductItem key={index} id={item._id} image={item.images} name={item.name} price={item.price} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default LatestCollection;

import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

const LatestCollection = () => {
  const { products } = useContext(ShopContext);
  const [latestProducts, setLatestProducts] = useState([]);

  useEffect(() => {
    setLatestProducts(products.slice(0, 10));
  }, [products]);

  return (
    <div className="my-10 bg-gradient-to-r from-black via-gray-900 to-pink-200 py-10 px-4 sm:px-8">
      {/* Section Title */}
      <div className="text-center py-6">
        <h2 className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-pink-300 to-white bg-clip-text text-transparent">
          LATEST COLLECTIONS
        </h2>
        <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-300 mt-2">
          Explore our newest arrivals for men, women, and kids. Trendy, comfortable, and perfect for every occasion.
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
        {latestProducts.map((item, index) => (
          <div
            key={index}
            className="bg-black rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition duration-300 cursor-pointer"
          >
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

export default LatestCollection;
