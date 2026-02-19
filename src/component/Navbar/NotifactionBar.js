import React, { useState, useEffect } from "react";
import { IoClose } from "react-icons/io5";

const NotificationBar = ({ onClose }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    onClose();
  };

  if (!isVisible) return null;

  return (
    <div
      className={`fixed h-[30px] top-0 left-0 w-full bg-floraPink text-floraPeach z-50 transition-transform duration-300 
      ${ isScrolled  ? " -translate-y-full" : "translate-y-0"}
      ${ !isVisible  ? " -translate-y-full" : "translate-y-0"}`}
    >
      <div className="  mx-auto flex items-center justify-center ">
        <p className="text-center w-[95%] m-0 text-[12px]">
           خصم 20% على جميع زينات الحفلات والباقات! اطلب الآن! 
        </p>
        <button
          onClick={handleClose}
          className=" text-floraPeach w-[5%] hover:text-white transition-colors duration-300"
          aria-label="Close notification"
        >
          <IoClose  />
        </button>
      </div>
    </div>
  );
};

export default NotificationBar;