import React, { useState } from "react";
import {  FaCreditCard, FaTruck, FaUser } from "react-icons/fa";
import axios from "axios";
import DeliveryMethodsStep from "../../component/Payment/DeliveryMethodsStep";
import PaymentMethodStep from "../../component/Payment/PaymentMethodStep";
import OrderSummary from "../../component/Payment/OrderSummary";
import PersonalDetailsStep from "../../component/Payment/PersonalDetailStep";
import PaymentStatus from "../../component/Loading/PaymentStatus";





// Main PaymentPage Component
const PaymentPage = ({ cart }) => {
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("visa");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [personalDetails, setPersonalDetails] = useState({ name: "", phone: "", address: "" });
  const [deliveryMethod, setDeliveryMethod] = useState("standard");
  const [cardDetails, setCardDetails] = useState({
    cardNumber: "",
    cardHolder: "",
    expiry: "",
    cvv: "",
  });
  const [paymentStatus, setPaymentStatus] = useState(null); 

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePersonalChange = (e) => {
    const { name, value } = e.target;
    setPersonalDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    setCardDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleVisaPayment = async () => {
    setLoading(true);
    setMessage("");
    try {
      const response = await axios.post("http://localhost:5000/api/payment/visa", {
        userId: "user123",
        amount: total,
        cardDetails,
        personalDetails,
        deliveryMethod,
      });
      setMessage(response.data.message);
      setPaymentStatus("success"); 
    } catch (error) {
      setMessage("فشل الدفع: " + (error.response?.data?.message || error.message));
      setPaymentStatus("failure"); // Set status to failure
    } finally {
      setLoading(false);
    }
  };

  const handleTabbyPayment = async () => {
    setLoading(true);
    setMessage("");
    try {
      const response = await axios.post("http://localhost:5000/api/payment/tabby", {
        userId: "user123",
        amount: total,
        personalDetails,
        deliveryMethod,
      });
      setMessage(response.data.message);
      setPaymentStatus("success"); // Set status to success
    } catch (error) {
      setMessage("فشل الدفع: " + (error.response?.data?.message || error.message));
      setPaymentStatus("failure"); // Set status to failure
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  // If paymentStatus is set, show PaymentStatus component
  if (paymentStatus) {
    return (
      <PaymentStatus
        status={paymentStatus}
        message={message}
        total={total}
        paymentMethod={paymentMethod}
        onReset={() => {
          setStep(1); // Reset to step 1
          setPaymentStatus(null); // Clear payment status
          setMessage(""); // Clear message
        }}
      />
    );
  }
  return (
    <div className="min-h-screen py-12  " >
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-black text-center mb-8 flex items-center justify-center gap-2 font-cairo">
          <FaCreditCard /> إتمام الشراء
        </h1>

        {/* Step Indicator */}
        <div className="flex justify-center gap-4 mb-8">
          <div className={`flex items-center gap-2 ${step === 1 ? "text-floraPink font-bold" : "text-gray-500"}`}>
            <FaUser /> 1. التفاصيل الشخصية
          </div>
          <div className={`flex items-center gap-2 ${step === 2 ? "text-floraPink font-bold" : "text-gray-500"}`}>
            <FaTruck /> 2. طريقة التوصيل
          </div>
          <div className={`flex items-center gap-2 ${step === 3 ? "text-floraPink font-bold" : "text-gray-500"}`}>
            <FaCreditCard /> 3. الدفع
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Side: Steps */}
          <div className="flex-1 bg-white rounded-lg shadow-md p-6">
            {step === 1 && (
              <PersonalDetailsStep
                personalDetails={personalDetails}
                handlePersonalChange={handlePersonalChange}
                nextStep={nextStep}
              />
            )}
            {step === 2 && (
              <DeliveryMethodsStep
                deliveryMethod={deliveryMethod}
                setDeliveryMethod={setDeliveryMethod}
                nextStep={nextStep}
                prevStep={prevStep}
              />
            )}
            {step === 3 && (
              <PaymentMethodStep
                paymentMethod={paymentMethod}
                setPaymentMethod={setPaymentMethod}
                cardDetails={cardDetails}
                handleCardChange={handleCardChange}
                handleVisaPayment={handleVisaPayment}
                handleTabbyPayment={handleTabbyPayment}
                loading={loading}
                message={message}
                prevStep={prevStep}
                total={total}
              />
            )}
          </div>

          {/* Right Side: Order Summary */}
          <OrderSummary cart={cart} step={step} deliveryMethod={deliveryMethod} />
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;