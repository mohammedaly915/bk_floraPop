import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  const src = "https://res.cloudinary.com/dswehdo2v/image/upload/v1742546893/61oRglzG7bL._AC_UF894_1000_QL80__f6edvr.jpg";

  return (
    <section className="relative h-screen w-full bg-cover bg-center overflow-hidden">
      {/* Background Image Container */}
      <div className="absolute inset-0 w-full h-full">
        <img
          alt="Birthday Party Decorations Background"
          src={src}
          className="w-full h-full object-cover brightness-[50%] transition-all duration-700 
            scale-105 hover:scale-100"
          loading="lazy"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
      </div>

      {/* Content Overlay */}
      <div className="relative h-full flex flex-col items-center justify-center text-center z-10 px-4">
        {/* Main Heading */}
        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-floraPeach 
            mb-6 leading-tight animate-slideInUp drop-shadow-lg "
        >
          اجعل كل عيد ميلاد <br className="hidden md:block" /> لا يُنسى مع فلورا بوب
        </h1>

        {/* Subheading */}
        <p
          className="text-lg sm:text-xl md:text-2xl text-floraPeach/90 mb-8 max-w-2xl 
            animate-slideInUp delay-200 font-medium tracking-wide"
        >
          زينات حفلات وأجمل الباقات لأحلى المناسبات
        </p>

        {/* Call-to-Action Button */}
        <Link to="/shop">
          <button
            className="bg-floraPeach text-floraPink px-10 py-4 rounded-full text-lg md:text-xl 
              font-semibold shadow-lg hover:bg-floraPink hover:text-white transition-all duration-300 
              transform hover:scale-110 hover:shadow-xl animate-slideInUp delay-400 
              border-2 border-floraPeach focus:ring-4 focus:ring-floraPink/50"
          >
            تسوق الآن
          </button>
        </Link>
      </div>
    </section>
  );
};

export default Hero;