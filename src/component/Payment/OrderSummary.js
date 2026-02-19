import React from 'react'

const OrderSummary = ({ cart, step, deliveryMethod }) => {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryCost = deliveryMethod === "standard" ? 15 : 30;
  
    return (
      <div className="lg:w-1/3 bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold text-floraPink mb-4 font-cairo">ملخص الطلب</h2>
        <ul className="mb-4 space-y-4">
          {cart.map((item) => (
            <li key={item.id} className="flex items-center gap-4">
              <img src={item.imgSrc} alt={item.name} className="w-16 h-16 object-cover rounded-md" />
              <div className="flex-1">
                <span className="text-gray-800 font-cairo">{item.name}</span>
                <p className="text-gray-600 font-cairo">
                  الكمية: {item.quantity} - ر.س {(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <div className="border-t pt-4">
          <p className="text-gray-600 font-bold font-cairo">
            الإجمالي: <span className="text-floraPink">ر.س {total.toFixed(2)}</span>
          </p>
          {step >= 2 && (
            <p className="text-gray-600 font-cairo">
              رسوم التوصيل: ر.س {deliveryCost.toFixed(2)}
            </p>
          )}
          {step >= 2 && (
            <p className="text-floraPink font-bold font-cairo">
              المجموع الكلي: ر.س {(total + deliveryCost).toFixed(2)}
            </p>
          )}
        </div>
      </div>
    );
  };

export default OrderSummary