import React from "react";
import { IoCartOutline } from "react-icons/io5";
import ProductCard from "../ProductCart/ProductCard";



const BestSeller = ({addToCart, bestSellers }) => {
  return (
    <section className="py-10 bg- relative z-10 my-12" dir="ltr">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-gray-600 mb-12 text-start ">
         Best Seller
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {bestSellers.map((item) => (
            <ProductCard
            addToCart={addToCart}
              key={item.id}
              id={item.id}
              name={item.name}
              price={item.price}
              imgSrc={item.img}
              isBestSeller={true}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSeller;