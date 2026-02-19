import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const CreateBouquetSection = () => {
  const sectionRef = useRef(null);

  // Parallax effect on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const scrollPosition = window.scrollY;
        sectionRef.current.style.backgroundPositionY = `${scrollPosition * 0.3}px`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="h-[60vh] overflow-hidden relative z-30 -mt-12 bg-floraPink text-white"
      // style={{
      //   backgroundImage: `url(https://res.cloudinary.com/dswehdo2v/image/upload/v1742712484/1-3_jrxvdl.png)`,
      //   backgroundSize: "cover",
      //   backgroundPosition: "center",
      //   backgroundAttachment: "fixed", // For a subtle parallax effect
      // }}
    >
     {/* Background Image */}
     <div className="absolute inset-0 w-full h-full">
        <img
          src="https://res.cloudinary.com/dswehdo2v/image/upload/v1742712484/1-3_jrxvdl.png"
          alt="تصميم باقة مميزة"
          className="w-full h-full object-cover brightness-75 transition-transform duration-700 scale-105 hover:scale-100"
          loading="lazy"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/60 to-transparent" />
      </div>
      {/* Gradient Overlay */}

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-floraPeach mb-6 font-cairo animate-slideInUp">
            صمم باقتك الخاصة
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-floraPeach/90 mb-8 max-w-3xl mx-auto font-cairo animate-slideInUp delay-200">
            اختر الزهور والديكورات التي تحبها لتصميم باقة فريدة تناسب ذوقك!
          </p>
          <Link to="/create-bouquet">
            <button className="bg-floraPeach text-floraPink px-10 py-4 rounded-full text-lg md:text-xl font-semibold shadow-lg hover:bg-white hover:text-floraPink transition-all duration-300 transform hover:scale-105 hover:shadow-xl animate-slideInUp delay-400 font-cairo">
              ابدأ الآن
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CreateBouquetSection;