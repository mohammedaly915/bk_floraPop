import React from 'react'

const PersonalDetailsStep =  ({ personalDetails, handlePersonalChange, nextStep }) => {
  return (
<div className="space-y-4">
    <h2 className="text-2xl font-semibold text-floraPink mb-4 font-cairo">التفاصيل الشخصية</h2>
    <div>
      <label className="block text-gray-600 mb-1 font-cairo">الاسم الكامل</label>
      <input
        type="text"
        name="name"
        value={personalDetails.name}
        onChange={handlePersonalChange}
        placeholder="أدخل اسمك"
        className="w-full py-2 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-floraPink"
      />
    </div>
    <div>
      <label className="block text-gray-600 mb-1 font-cairo">رقم الهاتف</label>
      <input
        type="tel"
        name="phone"
        value={personalDetails.phone}
        onChange={handlePersonalChange}
        placeholder="05XXXXXXXX"
        className="w-full py-2 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-floraPink"
      />
    </div>
    <div>
      <label className="block text-gray-600 mb-1 font-cairo">العنوان</label>
      <textarea
        name="address"
        value={personalDetails.address}
        onChange={handlePersonalChange}
        placeholder="أدخل عنوان التوصيل"
        className="w-full py-2 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-floraPink"
      />
    </div>
    <button
      onClick={nextStep}
      className="w-full py-2 rounded-md font-semibold bg-floraPink text-white hover:bg-floraPink/80 transition-all duration-300 font-cairo"
    >
      التالي
    </button>
  </div>  )
}

export default PersonalDetailsStep