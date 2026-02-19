import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const Menubar = () => {
    const [isHover ,setHover]=useState(false)
  const navItems = [
    { to: "/", label: "الرئيسية" },
    { to: "/shop", label: "المتجر", hasDropdown: true },
    { to: "/gallery", label: "معرض الصور" },
    { to: "/contact-us", label: "اتصل بنا" },
    { to: "/about-us", label: "من نحن" },
  ];

  const collections = [
    { to: "/shop/sell-bouquets", label: "Sell Bouquets" },
    { to: "/shop/balloons", label: "Balloons" },
    { to: "/shop/cup-of-bloom", label: "Cup of Bloom" },
    { to: "/shop/all-collections", label: "All Collections" },
  ];

  const handleHover = (item) => {
   if( item.to==="/shop"){
    setHover(true);
    setTimeout(() => setHover(false), 3000);
  } // Hide after 3 seconds
  };
  return (<>
    <div className="bg-white shadow-md  top-[80px] left-0 w-full z-[31]">
      {/* Full-width layout */}
      <div className="w-full flex justify-center items-center py-6 bg-gray-50">
        <div className="flex justify-center items-center gap-12 px-4 w-full max-w-[1440px]">
          {navItems.map((item) => (
            <div key={item.to} className="relative">
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `text-gray-900 font-semibold text-lg tracking-wide uppercase transition-all duration-300 
                  hover:text-floraPink ${isActive ? "text-floraPink border-b-2 border-floraPink" : ""}`
                }
                style={{ textDecoration: "none" }}
                onMouseEnter={() =>  handleHover(item)}
              >
                {item.label}
              </NavLink>
              {/* Full-width Dropdown */}
              
            </div>
          ))}
        </div>
      </div>
    </div>
{/* Dropdown bar */}
    {isHover&&(
                
                <div className="absolute z-[30]  flex justify-center items-center bg-white gap-8 py-2 px-4 w-[100vw] mx-auto"
                    onMouseEnter={() => setHover(true)} 
                >
                     
                  {collections.map((collection) => (
                    <NavLink
                      key={collection.to}
                      to={collection.to}
                      onMouseEnter={() => setHover(true)} 
                      className={({ isActive }) =>
                        `block px-6 py-3 text-gray-700 text-base font-medium hover:bg-floraPeach hover:text-floraPink 
                        transition-all duration-300 ${isActive ? "text-floraPink bg-floraPeach/20" : ""}`
                      }
                      style={{ textDecoration: "none" }}
                    >
                      {collection.label}
                    </NavLink>
                  ))}
                </div>
            )}
  </>
  );
};

export default Menubar;