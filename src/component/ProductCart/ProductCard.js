import React from 'react'
import { IoCartOutline } from 'react-icons/io5';
import { NavLink } from 'react-router-dom';

const ProductCard = ({id, name, price, imgSrc, isBestSeller ,addToCart}) => {
  const handleAddToCart = () => {
    addToCart({ id, name, price, imgSrc }); // Pass product details to addToCart
  };
  return (
    <div className="relative bg-white no-underline overflow-hidden transform transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      {/* Image Section */}
      <div className="relative w-full h-64 group overflow-hidden">
        <img
          src={imgSrc}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Overlay Effect on Hover */}
        <div className="absolute inset-0 bg-floraPink/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
       
        {isBestSeller && (
          <div className="absolute top-4 left-4 bg-floraPink text-white text-sm font-bold px-3 py-1 rounded-full font-cairo">
            الأكثر مبيعًا
          </div>
        )}
      </div>
      {/* Content Section */}
      <div className="p-2 text-start flex no-underline justify-between">
        <div>
        <NavLink
            to={`/product/${id}`} // Adjust the route as needed
            className="text-lg font-medium hover:underline text-black cursor-pointer truncate font-cairo"
            style={{ textDecoration: "none" }} // Prevents default underline
          >
            {name}
          </NavLink>        <p className="text-floraPink font-semibold mt-1 font-cairo">
          SAR {price.toFixed(2)}
        </p>
        </div>
         {/* Add to Cart Icon */}
         {/* <button className=" top-4 right-4 text-floraPink bg-white/80 p-2 rounded-full opacity-100 group-hover:opacity-100 transition-opacity duration-300 hover:text-floraPink/60">
          <IoCartOutline size={24} />
        </button> */}
        <button 
        onClick={handleAddToCart}
        className="absolute top-4 right-4 text-floraPink bg-white/80 p-2 rounded-full  group-hover:opacity-100 transition-opacity duration-300 hover:bg-floraPink hover:text-white">
                  <IoCartOutline size={24} />
        </button>
      </div>
    </div>
  );
};

export default ProductCard