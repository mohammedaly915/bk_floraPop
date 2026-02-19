import React from "react";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";

const PaymentStatus = ({ status, message, total, paymentMethod, onReset }) => {
  const isSuccess = status === "success";

  return (
    <div className="min-h-screen flex items-center justify-center py-12 bg-gray-100">
      <div className="bg-white rounded-lg shadow-md p-8 max-w-md w-full text-center">
        {/* Success or Failure Icon */}
        {isSuccess ? (
          <FaCheckCircle className="text-6xl text-green-500 mx-auto mb-4" />
        ) : (
          <FaTimesCircle className="text-6xl text-red-500 mx-auto mb-4" />
        )}

        {/* Status Message */}
        <h2 className="text-2xl font-bold text-gray-800 mb-4 font-cairo">
          {isSuccess ? "تم الدفع بنجاح!" : "فشل الدفع"}
        </h2>
        <p className="text-gray-600 mb-6 font-cairo">{message}</p>

        {/* Payment Details */}
        <div className="bg-gray-100 p-4 rounded-md mb-6">
          <p className="text-gray-700 font-cairo">
            <span className="font-semibold">المبلغ الإجمالي:</span> ر.س {total.toFixed(2)}
          </p>
          <p className="text-gray-700 font-cairo">
            <span className="font-semibold">طريقة الدفع:</span>{" "}
            {paymentMethod === "visa" ? "Visa" : "Tabby"}
          </p>
        </div>

        {/* Action Button */}
        <button
          onClick={onReset}
          className="w-full py-3 rounded-md font-semibold bg-floraPink text-white hover:bg-floraPink/80 transition-all duration-300 font-cairo"
        >
          العودة إلى الصفحة الرئيسية
        </button>
      </div>
    </div>
  );
};

export default PaymentStatus;