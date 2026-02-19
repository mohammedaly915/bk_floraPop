import React from "react";

const Sale = ({ sales }) => {
  return (
    <section className="py-16 bg-floraPeach/30">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-black mb-12  font-cairo">
          عروض خاصة
        </h2>
        <div
          className={`grid ${
            " sm:grid-cols-2 md:grid-cols-3"
          } gap-8`}
        >
          {sales.map((sale) => (
            <SaleCard
              key={sale.name}
              name={sale.name}
              original={sale.original}
              discounted={sale.discounted}
              imgSrc={sale.img}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sale;


const SaleCard = ({ name, original, discounted, imgSrc }) => {
  return (
    <div className="relative bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative w-full h-56">
        <img
          src={imgSrc}
          alt={name}
          className="w-full h-full object-cover  transition-transform duration-300 hover:scale-105"
        />
        {/* Discount Badge */}
        <div className="absolute top-4 right-4 bg-floraPink text-white text-sm font-bold px-3 py-1 rounded-full font-cairo">
          {Math.round(((original - discounted) / original) * 100)}% خصم
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 text-center">
        <h3 className="text-xl font-bold text-floraPink mb-2 font-cairo">
          {name}
        </h3>
        <div className="flex justify-center gap-3 mb-3">
          <p className="text-gray-500 line-through font-cairo">
            ر.س {original.toFixed(2)}
          </p>
          <p className="text-floraPink font-bold font-cairo">
            ر.س {discounted.toFixed(2)}
          </p>
        </div>
        <button className="bg-floraPink text-white px-5 py-2 rounded-full font-semibold font-cairo hover:bg-floraPink/80 transition-all duration-300">
          إضافة إلى السلة
        </button>
      </div>
    </div>
  );
};