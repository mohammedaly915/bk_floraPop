import React, { useEffect, useState } from "react";
import Hero from "../component/Home/Hero/Hero";
import Sale from "../component/Home/Sale";
import Services from "../component/Home/Sevices/Services";
import Packages from "../component/Home/Packages";
import DIYSection from "../component/Home/DIYSection";
import Testomential from "../component/Home/Testomential";
import BestSeller from "../component/Home/BestSeller";
import MostSeller from "../component/Home/MostSeller";
import CreateBouquetSection from "../component/Home/CreateBouqetSection";
import GalleryPreview from "../component/Home/GalleryPreview";
import GiftSection from "../component/Home/Sevices/Services";
import { BestSellersData, mostSellersData } from "../Data";
import useFetch from "../hooks/useFetch";
import axios from "axios";

const Home = ({addToCart}) => {
  const [product,setProduct]=useState([])
  
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:4000/packages");

        setProduct(response.data)
        console.log(product);
        
        
      } catch (err) {
        console.log(err);
        
      }
    };

    fetchData();
  }, []);
  

  return (
    <div className=" font-floraFont ">
      <Hero />

      <BestSeller addToCart={addToCart} bestSellers={product} />
 
      <GiftSection 
      imageUrl="https://res.cloudinary.com/dswehdo2v/image/upload/v1742712484/1-3_jrxvdl.png"
      title="ابحث عن الهدية المثالية"
        description="اختر من بين مجموعتنا المميزة من الهدايا التي تضيف لمسة من الفرح والأناقة لكل مناسبة"
      />

      <MostSeller addToCart={addToCart}  mostSellers={product} />

      
      <CreateBouquetSection />
      <Testomential />
      <GalleryPreview/>

      {/* Testimonials Section */}
    </div>
  );
};

export default Home;