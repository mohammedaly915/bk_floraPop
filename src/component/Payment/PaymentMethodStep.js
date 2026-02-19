import React from "react";
import { FaCcVisa } from "react-icons/fa";

const PaymentMethodStep = ({
  paymentMethod,
  setPaymentMethod,
  cardDetails,
  handleCardChange,
  handleVisaPayment,
  handleTabbyPayment,
  loading,
  message,
  prevStep,
  total,
}) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-floraPink mb-4 font-cairo">اختر طريقة الدفع</h2>
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setPaymentMethod("visa")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition-all duration-300 font-cairo ${
            paymentMethod === "visa"
              ? "bg-floraPink text-white shadow-md"
              : "bg-floraPeach text-floraPink hover:bg-floraPink hover:text-white"
          }`}
        >
          <FaCcVisa size={24} /> Visa
        </button>
        <button
          onClick={() => setPaymentMethod("tabby")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition-all duration-300 font-cairo ${
            paymentMethod === "tabby"
              ? "bg-floraPink text-white shadow-md"
              : "bg-floraPeach text-floraPink hover:bg-floraPink hover:text-white"
          }`}
        >
          <img
            src="https://res.cloudinary.com/dswehdo2v/image/upload/v1742519053/icon-256x256_nwvqcc.png"
            alt="Tabby Logo"
            className="w-6 h-6"
          />
          Tabby
        </button>
      </div>

      {paymentMethod === "visa" ? (
        <div className="space-y-4">
          <div>
            <label className="block text-gray-600 mb-1 font-cairo">رقم البطاقة</label>
            <input
              type="text"
              name="cardNumber"
              value={cardDetails.cardNumber}
              onChange={handleCardChange}
              placeholder="1234 5678 9012 3456"
              className="w-full py-2 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-floraPink"
            />
          </div>
          <div>
            <label className="block text-gray-600 mb-1 font-cairo">اسم حامل البطاقة</label>
            <input
              type="text"
              name="cardHolder"
              value={cardDetails.cardHolder}
              onChange={handleCardChange}
              placeholder="اسمك"
              className="w-full py-2 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-floraPink"
            />
          </div>
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-gray-600 mb-1 font-cairo">تاريخ الانتهاء</label>
              <input
                type="text"
                name="expiry"
                value={cardDetails.expiry}
                onChange={handleCardChange}
                placeholder="MM/YY"
                className="w-full py-2 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-floraPink"
              />
            </div>
            <div className="flex-1">
              <label className="block text-gray-600 mb-1 font-cairo">CVV</label>
              <input
                type="text"
                name="cvv"
                value={cardDetails.cvv}
                onChange={handleCardChange}
                placeholder="123"
                className="w-full py-2 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-floraPink"
              />
            </div>
          </div>
          <button
            onClick={handleVisaPayment}
            disabled={loading}
            className={`w-full py-3 rounded-md font-semibold transition-all duration-300 font-cairo ${
              loading ? "bg-gray-400 cursor-not-allowed" : "bg-floraPink text-white hover:bg-floraPink/80"
            }`}
          >
            {loading ? "جاري المعالجة..." : "ادفع الآن"}
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="text-center">
            <p className="text-lg text-gray-700 mb-2 font-cairo">ادفع لاحقًا مع Tabby</p>
            <p className="text-sm text-gray-500 font-cairo">قسّط مشترياتك على 4 دفعات بدون فوائد</p>
          </div>
          <div className="bg-white border border-floraPeach/50 rounded-lg p-6 shadow-md">
            {/* Tabby Header */}
            <div className="flex items-center justify-center gap-2 mb-4">
              
              <h3 className="text-xl font-semibold text-floraPink font-cairo">خطة الدفع مع </h3>
              <img
                src="https://res.cloudinary.com/dswehdo2v/image/upload/v1742519053/icon-256x256_nwvqcc.png"
                alt="Tabby Logo"
                className="w-8 h-8"
              />
            </div>
            {/* Payment Breakdown */}
            <div className="space-y-4">
              <div className="flex justify-between text-gray-800 font-cairo">
                <span>الإجمالي</span>
                <span>ر.س {total.toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-200 pt-2">
                <p className="text-gray-600 font-cairo">4 دفعات شهرية:</p>
                <p className="text-2xl font-bold text-floraPink font-cairo">
                  ر.س {(total / 4).toFixed(2)} <span className="text-sm text-gray-500">/ دفعة</span>
                </p>
              </div>
              <div className="text-sm text-gray-500 space-y-1 font-cairo">
                <p>الدفعة الأولى: الآن</p>
                <p>الدفعة الثانية: بعد 30 يومًا</p>
                <p>الدفعة الثالثة: بعد 60 يومًا</p>
                <p>الدفعة الرابعة: بعد 90 يومًا</p>
              </div>
              <div className="bg-floraPeach/10 p-3 rounded-md">
                <p className="text-sm text-gray-600 font-cairo">
                  بدون رسوم إضافية أو فوائد - فقط ادفع على أقساط مريحة!
                </p>
              </div>
            </div>
          </div>
          <button
            onClick={handleTabbyPayment}
            disabled={loading}
            className={`w-full py-3 rounded-md font-semibold transition-all duration-300 font-cairo ${
              loading ? "bg-gray-400 cursor-not-allowed" : "bg-floraPink text-white hover:bg-floraPink/80"
            }`}
          >
            {loading ? "جاري المعالجة..." : "ادفع مع Tabby"}
          </button>
        </div>
      )}
      <button
        onClick={prevStep}
        className="w-full py-3 mt-4 rounded-md font-semibold bg-gray-300 text-gray-800 hover:bg-gray-400 transition-all duration-300 font-cairo"
      >
        السابق
      </button>
      {message && <p className="mt-4 text-center text-gray-800 font-cairo">{message}</p>}
    </div>
  );
};

export default PaymentMethodStep;