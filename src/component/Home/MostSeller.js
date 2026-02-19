import React, { useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../ProductCart/ProductCard";



const MostSeller = ({ mostSellers ,addToCart }) => {
  // const [filter, setFilter] = useState("all");

  // const categories = [
  //   { id: "all", label: "All" },
  //   { id: "birthday", label: "Birthday" },
  //   { id: "wedding", label: "Wedding" },
  //   { id: "graduation", label: "Graduation" },
  // ];

  // const filteredItems = mostSellers.filter((item) =>
  //   filter === "all" ? true : item.category === filter
  // );

  return (
    <section className="py-16 bg-white relative z-20 -mt-12" dir="ltr">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center ">
          <h2 className="text-4xl font-bold text-gray-600">
            Most Seller
          </h2>
          <Link
            to="/shop"
            className="ml-4 text-floraPink font-medium hover:underline transition-all duration-300"
          >
            View All
          </Link>
        </div>
        
       <div className="flex gap-3 mb-12 justify-between">
       {/* <div className="flex gap-3 ">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setFilter(category.id)}
              className={`px-4 py-1 font-medium transition-all duration-300 font-cairo ${
                filter === category.id
                  ? "bg-floraPink text-white"
                  : "bg-floraPeach text-floraPink hover:bg-floraPink hover:text-white"
              }`}
            >
              {category.label}
            </button>
          ))}

        </div> */}
         
       </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {mostSellers.length > 0 ? (
            mostSellers.map((item) => (
                <ProductCard
                  addToCart={addToCart}
                  key={item.id}
                  id={item.id}
                  name={item.name}
                  price={item.price}
                  imgSrc={item.img}
                  isBestSeller={false}
                />
            ))
          ) : (
            <p className="text-gray-600 col-span-full font-cairo">
              No items in this category.{" "}
              <Link
                to="/shop"
                className="text-floraPink hover:underline"
              >
                Browse our shop
              </Link>
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
export default MostSeller;