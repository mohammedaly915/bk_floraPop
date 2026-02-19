import React from 'react';
import { Link } from 'react-router-dom';

const GiftSection = ({ imageUrl, title, description }) => {
  return (
    <div className=" h-[60vh] bg-floraThird/20 my-12">
      <div className="h-full mx-auto ">
        <div className="h-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Content Column */}
          <div className='px-6 ml-[100px]'>
            <h2 className="text-3xl font-semibold mb-4 text-gray-800">{title}</h2>
            <p className="text-lg text-gray-600">{description}</p>
            <Link to="/shop">
            <button className="mt-6 bg-floraPink hover:bg-floraPink/50 text-white font-semibold py-3 px-6 rounded-full transition duration-300">
            اعثر على الهدية المثالية            
            </button>
            </Link>

          </div>

          {/* Image Column */}
          <div
              className="h-full  overflow-hidden shadow-lg bg-cover  bg-bottom"
              style={{ backgroundImage: `url(${imageUrl})` }}
            >
            </div>


          
        </div>
      </div>
    </div>
  );
};

export default GiftSection;
