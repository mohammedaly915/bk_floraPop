import React, { useState, useEffect } from "react";
import { FaSearch, FaFilter } from "react-icons/fa";
import { motion } from "framer-motion";
import { t } from "i18next";
import i18n from "../i18n";
import ProductCard from "../component/ProductCart/ProductCard";

// Shop Component
const Shop = ({addToCart}) => {
  const [view, setView] = useState("packages");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [sortBy, setSortBy] = useState("latest");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const isArabic = i18n.language === "ar";

  const [language, setLanguage] = useState("ar"); // "ar" for Arabic, "en" for English
  const [packages, setPackages] = useState([]);
  const [sales, setSales] = useState([]);

  const categories = {
    ar: ["الورود", "الشوكلاتة", "البالون"],
    en: ["Roses", "Chocolate", "Balloons"],
  };

  const content = {
    ar: {
      
      sortOptions: ["الأحدث", "الأقدم", "الأرخص", "الأغلى"],
      itemsFound: (count) => `${count} منتج تم العثور عليه`,
     
      bestSeller: "الأكثر مبيعًا",
    },
    en: {
      
      sortOptions: ["Latest", "Oldest", "Cheapest", "Most Expensive"],
      itemsFound: (count) => `${count} items found`,
      
      bestSeller: "Best Seller",
    },
  };


  // Fetch data on mount
  useEffect(() => {
    fetch("http://localhost:4000/packages")
      .then((res) => res.json()) 
      .then((data) => setPackages(data))
      .catch((err) => console.error("Error fetching packages:", err));

    fetch("http://localhost:4000/sales")
      .then((res) => res.json())
      .then((data) => setSales(data))
      .catch((err) => console.error("Error fetching sales:", err));
  }, []);


  // Filter and sort logic
  const filterItems = (items) => {
    return items
      .filter((item) => {
        const matchesCategories =
          selectedCategories.length === 0 ||
          selectedCategories.every((cat) => item.categories[language].includes(cat));
        const matchesPrice = item.price >= priceRange[0] && item.price <= priceRange[1];
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategories && matchesPrice && matchesSearch;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case "latest": return new Date(b.date) - new Date(a.date);
          case "oldest": return new Date(a.date) - new Date(b.date);
          case "cheap": return a.price - b.price;
          case "expensive": return b.price - a.price;
          default: return 0;
        }
      });
  };

  const filteredPackages = filterItems(packages);
  const filteredSales = filterItems(sales);

  return (
    <div className={`w-[100vw]  bg-gray-50 min-h-screen ${language === "ar" ? "font-cairo" : "font-sans"}`}>
      <ShopHero
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        language={language}
        content={t("Shop")}
      />

      

      {/* Main Content */}
      <div className="w-full py-12 container mx-auto  flex gap-[10px] ">
        <Sidebar
          isOpen={isSidebarOpen}
          setIsOpen={setIsSidebarOpen}
          categories={categories[language]}
          selectedCategories={selectedCategories}
          setSelectedCategories={setSelectedCategories}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          isArabic={isArabic}
          />

        <div className="w-full">
          <SortBar
            view={view}
            setView={setView}
            sortBy={sortBy}
            setSortBy={setSortBy}
            itemCount={view === "packages" ? filteredPackages.length : filteredSales.length}
            toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
            language={language}
            content={content}
            />

          {view === "packages" && (
            <section className="mt-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPackages.length ? (
                  filteredPackages.map((pkg) => (
                    <ProductCard
                      addToCart={addToCart}
                      key={pkg.id}
                      id={pkg.id}
                      name={pkg.name}
                      price={pkg.price}
                      imgSrc={pkg.img}
                      isBestSeller={pkg.isBestSeller}
                      language={language}
                      content={content}
                      />
                    
                  ))
                ) : (
                  <p className="text-center text-gray-600 col-span-full text-lg">
                    {t("Shop.noPackages")}
                  </p>
                )}
              </div>
            </section>
          )}

          {view === "sales" && (
            <section className="mt-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredSales.length ? (
                  filteredSales.map((sale) => (
                    <ProductCard
                      key={sale.id}
                      id={sale.id}
                      name={sale.name}
                      price={sale.discounted || sale.price}
                      imgSrc={sale.img}
                      isBestSeller={sale.isBestSeller}
                      language={language}
                      content={t("Shop")}
                    />
                  ))
                ) : (
                  <p className="text-center text-gray-600 col-span-full text-lg">
                    {t("Shop.noSales")}
                  </p>
                )}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

// ShopHero Component
const ShopHero = ({ searchQuery, setSearchQuery }) => (
  <section className="relative h-[50vh] bg-gradient-to-b from-floraPink to-floraPink/80">
    <div className="h-full flex flex-col items-center justify-center relative text-center z-10">
      <h1 className="text-5xl md:text-6xl font-extrabold text-floraPeach mb-6">
        {t("Shop.discover")}
      </h1>
      <div className="relative w-full max-w-lg">
        <input
          type="text"
          placeholder={t("Shop.searchPlaceholder")}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full py-4 pl-12 pr-4 text-gray-800 bg-white rounded-full shadow-lg focus:outline-none focus:ring-2 focus:ring-floraPeach transition-all duration-300 placeholder-gray-400"
        />
        <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-floraPink text-xl" />
      </div>
    </div>
  </section>
);

// Sidebar Component
const Sidebar = ({
  isOpen,
  setIsOpen,
  categories,
  selectedCategories,
  setSelectedCategories,
  priceRange,
  setPriceRange,
  isArabic
}) => (
  <motion.div
    className={` inset-y-0 ${isArabic === "ar" ? "right-0" : "left-0"}   bg-white shadow-2xl p-6   md:relative  md:shadow-none  duration-300`}
    // initial={{ x: language === "ar" ? "100%" : "-100%" }}
    // animate={{ x: isOpen ? 0 : language === "ar" ? "100%" : "-100%" }}
    transition={{ duration: 0.3 }}
  >
    <div className="flex justify-between items-center mb-6 md:hidden">
      <h3 className="text-xl font-semibold text-floraPink">{t("Shop.filterResults")}</h3>
      <button onClick={() => setIsOpen(false)} className="text-gray-600">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <div className="space-y-4">
      <h4 className="text-lg font-semibold text-gray-800">{t("Shop.categories")}</h4>
      {categories.map((category) => (
        <label key={category} className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={selectedCategories.includes(category)}
            onChange={() => {
              setSelectedCategories((prev) =>
                prev.includes(category) ? prev.filter((cat) => cat !== category) : [...prev, category]
              );
            }}
            className="form-checkbox h-5 w-5 text-floraPink rounded focus:ring-floraPink"
          />
          <span className="text-gray-700">{category}</span>
        </label>
      ))}
    </div>

    {/* <div className="mt-8 space-y-4">
      <h4 className="text-lg font-semibold text-gray-800">{t("Shop.priceRange")
      }</h4>
      <input
        type="range"
        min="0"
        max="1000"
        value={priceRange[0]}
        onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
        className="w-full accent-floraPink"
      />
      <input
        type="range"
        min="0"
        max="1000"
        value={priceRange[1]}
        onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
        className="w-full accent-floraPink"
      />
      <div className="flex justify-between text-gray-700">
        <span>SAR {priceRange[0]}</span>
        <span>SAR {priceRange[1]}</span>
      </div>
    </div> */}
  </motion.div>
);

// SortBar Component
const SortBar = ({ view, setView, sortBy, setSortBy, itemCount, toggleSidebar, language, content }) => (
  <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4  shadow-md">
    
    <div className="flex w-full
     items-center justify-between gap-4">
      <button onClick={toggleSidebar} className="md:hidden p-2 text-floraPink hover:bg-floraPeach/20 rounded-full">
        <FaFilter size={20} />
      </button>
      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className="p-2 rounded-lg border text-floraPink focus:outline-none focus:ring-2 focus:ring-floraPink"
      >
        {content[language].sortOptions.map((option, index) => (
          <option key={index} value={["latest", "oldest", "cheap", "expensive"][index]}>
            {option}
          </option>
        ))}
      </select>
      <span className="text-gray-700">{content[language].itemsFound(itemCount)}</span>
    </div>
  </div>
);

export default Shop;