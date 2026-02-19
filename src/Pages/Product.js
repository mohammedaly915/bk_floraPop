import React, { useState } from "react";
import ProductCard from "../component/ProductCart/ProductCard";
import { useParams } from "react-router-dom";

// Placeholder image path for the main product
const mainImage =
  "https://res.cloudinary.com/dswehdo2v/image/upload/v1742543981/WhatsApp_Image_2025-03-21_at_01.23.50_57e655c6_egkqsv.jpg";

// Placeholder data for related products
const relatedProducts = [
  {
    id: 1,
    name: "Sunshine Bouquet",
    price: 39.99,
    image:
      "https://res.cloudinary.com/dswehdo2v/image/upload/v1742543981/WhatsApp_Image_2025-03-21_at_01.23.50_57e655c6_egkqsv.jpg",
  },
  {
    id: 2,
    name: "Party Popper Bundle",
    price: 49.99,
    image:
      "https://res.cloudinary.com/dswehdo2v/image/upload/v1742543981/WhatsApp_Image_2025-03-21_at_01.23.50_57e655c6_egkqsv.jpg",
  },
  {
    id: 3,
    name: "Romantic Bloom Set",
    price: 69.99,
    image:
      "https://res.cloudinary.com/dswehdo2v/image/upload/v1742543981/WhatsApp_Image_2025-03-21_at_01.23.50_57e655c6_egkqsv.jpg",
  },
];

const ProductDetails = ({ addToCart }) => {
  const {id} =useParams()
  const product = {
    "id": 2,
    "name":"باقة بلوم كب",
    "price": 200,
    "img": "https://res.cloudinary.com/dswehdo2v/image/upload/v1742546893/61oRglzG7bL._AC_UF894_1000_QL80__f6edvr.jpg",
    "categories": {
      "ar": ["البالون"],
      "en": ["Balloons"]
    },
    "date": "2023-09-15",
    "isBestSeller": false
  };
  const matchedProduct = product.id === parseInt(id) ? product : {};
  console.log(matchedProduct);
  
  return (
    <div className="pt-20 container mx-auto px-4 md:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <ProductImageGallery mainImage={mainImage} productName={product.name} />
        <ProductInfo product={product} addToCart={addToCart} />
      </div>
      <RelatedProducts relatedProducts={relatedProducts} addToCart={addToCart} />
    </div>
  );
};

// ProductImageGallery Component
const ProductImageGallery = ({ mainImage, productName }) => {
  return (
    <div className="flex flex-col items-center overflow-hidden">
      <img
        src={mainImage}
        alt={productName}
        className="w-full object-cover rounded-lg shadow-md mb-6"
      />
    </div>
  );
};

// ProductInfo Component
const ProductInfo = ({ product, addToCart }) => {
  const [selectedSize, setSelectedSize] = useState("Medium");
  const [selectedColor, setSelectedColor] = useState("Pink");
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      imgSrc: product.imgSrc,
      selectedSize,
      selectedColor,
      quantity,
    });
  };

  return (
    <div className="bg-white p-8">
      <h1 className="text-3xl md:text-4xl font-serif font-bold text-floraPink mb-4">
        {product.name}
      </h1>
      <p className="text-2xl text-gray-800 mb-4">${product.price.toFixed(2)}</p>
      <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>

      {/* Size Selection */}
      <div className="mb-6">
        <label className="block text-gray-700 font-semibold mb-2">Size:</label>
        <div className="flex gap-[5px]">
          {product.sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`px-4 py-2 rounded-full border-2 ${
                selectedSize === size
                  ? "bg-floraPink text-white border-floraPink"
                  : "border-gray-300 text-gray-700 hover:border-floraPink"
              } transition-all duration-300`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Color Selection with Circles */}
      <div className="mb-6">
        <label className="block text-gray-700 font-semibold mb-2">Balloon Color:</label>
        <div className="flex gap-4">
          {product.colors.map((color) => (
            <button
              key={color.name}
              onClick={() => setSelectedColor(color.name)}
              className={`w-8 h-8 rounded-full border-2 transition-all duration-300 ${
                selectedColor === color.name
                  ? "border-floraPink scale-125 shadow-md"
                  : "border-gray-300 hover:border-floraPink"
              }`}
              style={{ backgroundColor: color.hex }}
              title={color.name} // Tooltip for accessibility
            />
          ))}
        </div>
      </div>

      {/* Quantity Selector */}
      <div className="mb-6">
        <label className="block text-gray-700 font-semibold mb-2">Quantity:</label>
        <div className="flex items-center gap-[5px]">
          <button
            onClick={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}
            className="px-4 py-2 bg-gray-200 rounded-full hover:bg-gray-300 transition-all duration-300"
          >
            -
          </button>
          <span className="text-lg text-gray-700">{quantity}</span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="px-4 py-2 bg-gray-200 rounded-full hover:bg-gray-300 transition-all duration-300"
          >
            +
          </button>
        </div>
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        className="w-full bg-floraPink text-white py-3 rounded-full hover:bg-floraPinkDark transition-all duration-300"
      >
        Add to Cart
      </button>
    </div>
  );
};

// RelatedProducts Component
const RelatedProducts = ({ relatedProducts, addToCart }) => {
  return (
    <div className="mt-16">
      <h2 className="text-2xl md:text-3xl font-serif text-floraPink mb-8 text-start">
        Related Bouquets
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {relatedProducts.map((relatedProduct) => (
          <ProductCard
            key={relatedProduct.id}
            id={relatedProduct.id}
            name={relatedProduct.name}
            price={relatedProduct.price}
            imgSrc={relatedProduct.image}
            isBestSeller={relatedProduct.id === 1}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductDetails;