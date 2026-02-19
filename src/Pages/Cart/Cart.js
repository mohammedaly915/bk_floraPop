import React, { useState } from "react";
import { FaShoppingCart, FaTrash, FaPlus, FaMinus } from "react-icons/fa";
import { Link } from "react-router-dom";

// Component: CartItem
const CartItem = ({ item, updateQuantity, removeItem }) => (
  <div className="bg-white rounded-lg shadow-md p-6 mb-6 flex items-center gap-6 transform transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
    <img
      src={item.imgSrc}
      alt={item.name}
      className="w-24 h-24 object-cover rounded-md border border-gray-200"
    />
    <div className="flex-1">
      <h3 className="text-xl font-semibold text-floraPink font-cairo">{item.name}</h3>
      <p className="text-gray-600 font-cairo">ر.س {item.price.toFixed(2)}</p>
      <div className="flex items-center gap-4 mt-3">
        <button
          onClick={() => updateQuantity(item.id, -1)}
          className="p-2 bg-floraPink text-white rounded-full hover:bg-floraPink/80 transition-colors duration-300"
        >
          <FaMinus size={14} />
        </button>
        <span className="text-gray-800 font-medium text-lg font-cairo">{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.id, 1)}
          className="p-2 bg-floraPink text-white rounded-full hover:bg-floraPink/80 transition-colors duration-300"
        >
          <FaPlus size={14} />
        </button>
      </div>
    </div>
    <button
      onClick={() => removeItem(item.id)}
      className="text-floraPink hover:text-red-600 transition-colors duration-300"
    >
      <FaTrash size={20} />
    </button>
  </div>
);

// Component: CartSummary
const CartSummary = ({ total }) => (
  <div className="lg:w-1/3 bg-white rounded-lg shadow-md p-6 sticky top-20">
    <h2 className="text-2xl font-semibold text-floraPink mb-4 font-cairo">ملخص الطلب</h2>
    <p className="text-gray-600 mb-6 font-cairo">
      الإجمالي: <span className="font-bold text-floraPink">ر.س {total.toFixed(2)}</span>
    </p>
    <Link to="/payment">
      <button className="w-full bg-floraPink text-white px-6 py-3 rounded-full font-semibold hover:bg-floraPink/80 transition-all duration-300 shadow-md hover:shadow-lg font-cairo">
        الدفع
      </button>
    </Link>
  </div>
);

// Main Component: CartPage
const CartPage = ({ cart, setCart }) => {
  const [cartItems, setCartItems] = useState(
   cart 
  );

  const updateQuantity = (id, delta) => {
    const updatedItems = cartItems.map((item) =>
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    );
    setCartItems(updatedItems);
    if (setCart) setCart(updatedItems); // Update parent state if provided
  };

  const removeItem = (id) => {
    const updatedItems = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedItems);
    if (setCart) setCart(updatedItems); // Update parent state if provided
  };

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen mt-[10vh] bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-black  mb-12 flex items-center  gap-3 font-cairo">
           السلة
        </h1>

        {cartItems.length === 0 ? (
          <div className="text-center">
            <p className="text-gray-600 text-lg font-cairo mb-6">سلتك فارغة</p>
            <Link to="/shop">
              <button className="px-6 py-3 bg-floraPink text-white rounded-full font-semibold hover:bg-floraPink/80 transition-all duration-300 font-cairo">
                تسوق الآن
              </button>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Cart Items */}
            <div className="flex-1">
              {cartItems.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  updateQuantity={updateQuantity}
                  removeItem={removeItem}
                />
              ))}
            </div>

            {/* Cart Summary */}
            <CartSummary total={total} />
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;