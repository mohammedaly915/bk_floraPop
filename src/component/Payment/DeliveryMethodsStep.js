import React from 'react'

const DeliveryMethodsStep = ({ deliveryMethod, setDeliveryMethod, nextStep, prevStep }) => {
  return (
<div className="space-y-4">
    <h2 className="text-2xl font-semibold text-floraPink mb-4 font-cairo">اختر طريقة التوصيل</h2>
    <div className="flex flex-col gap-4">
      <label className="flex items-center gap-2 p-4 bg-floraPeach rounded-md cursor-pointer">
        <input
          type="radio"
          name="delivery"
          value="standard"
          checked={deliveryMethod === "standard"}
          onChange={() => setDeliveryMethod("standard")}
          className="form-radio text-floraPink"
        />
        <span className="text-gray-800 font-cairo">توصيل عادي (2-3 أيام) - ر.س 15</span>
      </label>
      <label className="flex items-center gap-2 p-4 bg-floraPeach rounded-md cursor-pointer">
        <input
          type="radio"
          name="delivery"
          value="express"
          checked={deliveryMethod === "express"}
          onChange={() => setDeliveryMethod("express")}
          className="form-radio text-floraPink"
        />
        <span className="text-gray-800 font-cairo">توصيل سريع (24 ساعة) - ر.س 30</span>
      </label>
    </div>
    <div className="flex gap-4">
      <button
        onClick={prevStep}
        className="flex-1 py-2 rounded-md font-semibold bg-gray-300 text-gray-800 hover:bg-gray-400 transition-all duration-300 font-cairo"
      >
        السابق
      </button>
      <button
        onClick={nextStep}
        className="flex-1 py-2 rounded-md font-semibold bg-floraPink text-white hover:bg-floraPink/80 transition-all duration-300 font-cairo"
      >
        التالي
      </button>
    </div>
  </div>  )
}

export default DeliveryMethodsStep