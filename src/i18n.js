// src/i18n.js
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import Home from './Pages/Home';




const resources = {
  eng: {
   translation: {
    Home:{},
    Shop:{
      discover: "Discover Our Collection",
      searchPlaceholder: "Search for a package...",
      packages: "Packages",
      sales: "Sales",
      filterResults: "Filter Results",
      categories: "Categories",
      priceRange: "Price Range",
      sortOptions: ["Latest", "Oldest", "Cheapest", "Most Expensive"],
      itemsFound: (count) => `${count} items found`,
      noPackages: "No packages match the search",
      noSales: "No sales match the search",
      bestSeller: "Best Seller",
    },
    Contact:{},
    About:{},
    Gallery:{}
    }
  },

  

  ar: {
    translation: {
    Shop:{
      discover: "اكتشف تشكيلتنا",
      searchPlaceholder: "ابحث عن باقة...",
      packages: "الباقات",
      sales: "العروض",
      filterResults: "تصفية النتائج",
      categories: "الفئات",
      priceRange: "نطاق السعر",
      sortOptions: ["الأحدث", "الأقدم", "الأرخص", "الأغلى"],
      itemsFound: (count) => `${count} منتج تم العثور عليه`,
      noPackages: "لا توجد باقات تطابق البحث",
      noSales: "لا توجد عروض تطابق البحث",
      bestSeller: "الأكثر مبيعًا",},

    }
    
  },
};
const savedLanguage = localStorage.getItem('language') || 'eng';


i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: savedLanguage, // default language
    fallbackLng: 'ar', // fallback language
    interpolation: {
      escapeValue: false, // React already does escaping
    },
  });

export default i18n;

// const content = {
//     ar: {
//       discover: "اكتشف تشكيلتنا",
//       searchPlaceholder: "ابحث عن باقة...",
//       packages: "الباقات",
//       sales: "العروض",
//       filterResults: "تصفية النتائج",
//       categories: "الفئات",
//       priceRange: "نطاق السعر",
//       sortOptions: ["الأحدث", "الأقدم", "الأرخص", "الأغلى"],
//       itemsFound: (count) => `${count} منتج تم العثور عليه`,
//       noPackages: "لا توجد باقات تطابق البحث",
//       noSales: "لا توجد عروض تطابق البحث",
//       bestSeller: "الأكثر مبيعًا",
//     },
//     en: {
//       discover: "Discover Our Collection",
//       searchPlaceholder: "Search for a package...",
//       packages: "Packages",
//       sales: "Sales",
//       filterResults: "Filter Results",
//       categories: "Categories",
//       priceRange: "Price Range",
//       sortOptions: ["Latest", "Oldest", "Cheapest", "Most Expensive"],
//       itemsFound: (count) => `${count} items found`,
//       noPackages: "No packages match the search",
//       noSales: "No sales match the search",
//       bestSeller: "Best Seller",
//     },
//   };