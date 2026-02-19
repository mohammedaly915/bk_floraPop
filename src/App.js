import React, { useState } from "react";
import {  Route, Routes } from "react-router-dom";
import Navbar from "./component/Navbar/Navbar";
import Home from "./Pages/Home";
import Shop from "./Pages/Shop";
import Gallery from "./Pages/Gallery";
import ContactUs from "./Pages/ContactUs";
import AboutUs from "./Pages/AboutUs";
import CartPage from "./Pages/Cart/Cart";
import PaymentPage from "./Pages/Payment/PaymentPage";
import Footer from "./component/Home/Footer";
import ProductDetails from "./Pages/Product";
import Menubar from "./component/Navbar/Menubar";
import { useTranslation } from "react-i18next";


function App() {

  const [cart, setCart] = useState([]);
  const {  i18n } = useTranslation();
    const isArabic = i18n.language === "ar";

  // Function to add item to cart
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      console.log(existingItem);
      
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      // If item doesn't exist, add it with quantity 1
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };
  console.log(cart);
  
  return (
      <div className="min-h-screen font-floraFont " dir={isArabic ? "rtl" : "ltr"}>
    <Navbar  cart={cart}/>
      <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route path="/shop" element={<Shop addToCart={addToCart}/>} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/cart" element={<CartPage cart={cart} setCart={setCart} />} />
        <Route path="/payment" element={<PaymentPage cart={cart} />} />
        
      </Routes>
      <Footer/>

      </div>
  );
}

export default App;








