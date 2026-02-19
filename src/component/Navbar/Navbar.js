import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { HiOutlineSearch, HiOutlineShoppingBag } from "react-icons/hi";
import NotificationBar from "./NotifactionBar";
import Menubar from "./Menubar";
import { useTranslation } from "react-i18next";

const Navbar = ({cart}) => {
  const [isNotificationVisible, setIsNotificationVisible] = useState(true);
  const [navbarTop, setNavbarTop] = useState("top-0");
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === "ar";



  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50 || !isNotificationVisible) {
        setNavbarTop("top-0");
      } else {
        setNavbarTop("top-[40px]");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isNotificationVisible]);

  const changeLanguage = (value) => {
    const newLanguage = i18n.language === value ? "eng" : "ar";
    i18n.changeLanguage(newLanguage);
    localStorage.setItem("language", newLanguage);
  };

  return (
    <>
      {/* <NotificationBar onClose={() => setIsNotificationVisible(false)} /> */}
      <nav
        
        className={`bg-floraPeach font-floraFont shadow-lg  left-0 w-full z-40 transition-all duration-300 ${navbarTop} border-b border-floraPink/20`}
      >
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          {/* Left Side: Cart and Search Icons */}
          <div className="flex items-center gap-6">
            <Link
              to="/search"
              className="text-gray-800 transition-all duration-300 hover:text-floraPink hover:scale-110 relative group"
              style={{ textDecoration: "none" }}
            >
              <HiOutlineSearch size={28} />
              <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-sm text-floraPink opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Search
              </span>
            </Link>
            <Link
              to="/cart"
              className="text-gray-800 transition-all duration-300 hover:text-floraPink hover:scale-110 relative group"
              style={{ textDecoration: "none" }}
            >  
              <div className="relative">
                {/* Cart Badge */}
                {cart.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-floraPink text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                      {cart.length}
                    </span>
                  )}
              </div>
              <HiOutlineShoppingBag size={28} />
              
            </Link>
          </div>

          {/* Center: Logo */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <Link to="/" className="flex items-center">
              <img
                src="https://res.cloudinary.com/dswehdo2v/image/upload/v1742344508/logo_bgzmmt.svg"
                alt="Flora Pop Logo"
                className="w-[12vh] h-[12vh] transition-transform duration-500 hover:scale-110 hover:rotate-3"
              />
            </Link>
          </div>

          {/* Right Side: Language Selector */}
          <div className="flex items-center">
            <select
              className="bg-transparent border-none text-gray-800 font-semibold text-lg cursor-pointer focus:outline-none transition-all duration-300 hover:text-floraPink"
              defaultValue="ar"
            >
              <option value="ar"  onClick={()=>changeLanguage("ar")}  >العربية</option>
              <option value="en" onClick={()=>changeLanguage("eng")}>English</option>
            </select>
          </div>
        </div>

          <Menubar/>
        
      </nav>
    </>
  );
};

export default Navbar;