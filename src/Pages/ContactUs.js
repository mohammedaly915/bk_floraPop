import React from "react";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaGift, FaTruck, FaHeadset } from "react-icons/fa";
import { motion } from "framer-motion";

const ContactUs = () => {
  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const hoverScale = {
    hover: { scale: 1.05, transition: { duration: 0.3 } },
  };

  return (
    <div className=" min-h-screen  font-cairo">
      <div className="container mx-auto px-4 py-16">
        {/* Title */}
        <motion.h1
          className="text-4xl md:text-5xl font-extrabold text-black mb-16 text-end"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          تواصل معنا
        </motion.h1>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Section: Image and Contact Details */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: { transition: { staggerChildren: 0.2 } },
            }}
          >
            {/* Contact Details */}
            <motion.div variants={fadeInUp} className="space-y-8 bg-white p-8 shadow-xl ">
              <h2 className="text-2xl font-bold text-black text-right">معلومات الاتصال</h2>
              <ul className="space-y-6 text-gray-800 text-right">
                <li className="flex items-center justify-end gap-4">
                  <span className="text-lg">+966 55 123 4567</span>
                  <FaPhone className="text-floraPink" size={22} />
                </li>
                <li className="flex items-center justify-end gap-4">
                  <span className="text-lg">info@florapop.sa</span>
                  <FaEnvelope className="text-floraPink" size={22} />
                </li>
                <li className="flex items-center justify-end gap-4">
                  <span className="text-lg">الرياض، المملكة العربية السعودية</span>
                  <FaMapMarkerAlt className="text-floraPink" size={22} />
                </li>
              </ul>
            </motion.div>

            {/* Image */}
            <motion.div variants={fadeInUp} className="mt-8 shadow-xl overflow-hidden">
              <img
                src="https://res.cloudinary.com/dswehdo2v/image/upload/v1742712482/Cheers-Birthday-Balloon-Bouquet_s7aql1.jpg"
                alt="تواصل مع فلورا بوب"
                className="w-full h-96 object-cover transition-transform duration-500 hover:scale-105"
              />
            </motion.div>
          </motion.div>

          {/* Right Section: Contact Form */}
          <motion.form
            className="bg-white p-8 shadow-xl "
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: { transition: { staggerChildren: 0.2 } },
            }}
          >
            <motion.div variants={fadeInUp} className="mb-6">
              <label className="block text-gray-800 font-bold mb-2">الاسم</label>
              <input
                type="text"
                placeholder="أدخل اسمك"
                className="w-full p-3 border border-floraPink/40 bg-floraPink/10 text-gray-700 focus:outline-none focus:ring-2 focus:ring-floraPeach transition-all duration-300 placeholder-gray-400"
              />
            </motion.div>

            <motion.div variants={fadeInUp} className="mb-6">
              <label className="block text-gray-800 font-bold mb-2">البريد الإلكتروني</label>
              <input
                type="email"
                placeholder="أدخل بريدك الإلكتروني"
                className="w-full p-3 border border-floraPink/40 bg-floraPink/10 text-gray-700 focus:outline-none focus:ring-2 focus:ring-floraPeach transition-all duration-300 placeholder-gray-400"
              />
            </motion.div>
            <motion.div variants={fadeInUp} className="mb-6">
              <label className="block text-gray-800 font-bold mb-2">رقم الجوال</label>
              <input
                type="text"
                placeholder="أدخل رقم الجوال "
                className="w-full p-3 border border-floraPink/40 bg-floraPink/10 text-gray-700 focus:outline-none focus:ring-2 focus:ring-floraPeach transition-all duration-300 placeholder-gray-400"
              />
            </motion.div>

            <motion.div variants={fadeInUp} className="mb-6">
              <label className="block text-gray-800 font-bold mb-2">الرسالة</label>
              <textarea
                placeholder="اكتب رسالتك هنا..."
                className="w-full p-3 border border-floraPink/40 bg-floraPink/10 text-gray-700 focus:outline-none focus:ring-2 focus:ring-floraPeach transition-all duration-300 placeholder-gray-400 resize-none"
                rows="6"
              />
            </motion.div>

            <motion.button
              type="submit"
              variants={hoverScale}
              whileHover="hover"
              className="w-full bg-floraPink text-white px-6 py-3 font-bold hover:bg-floraPink/90 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              إرسال الرسالة
            </motion.button>
          </motion.form>
        </div>

        {/* Features Section */}
        <motion.section
          className="mt-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: { transition: { staggerChildren: 0.2 } },
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div
              className="bg-white p-6 shadow-lg  text-center"
            >
              <FaGift className="text-floraPink text-4xl mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">هدايا مميزة</h3>
              <p className="text-gray-600">نقدم تشكيلة واسعة من الهدايا الفريدة لكل المناسبات.</p>
            </div>
            <div
              className="bg-white p-6 shadow-lg  text-center"
            >
              <FaTruck className="text-floraPink text-4xl mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">توصيل سريع</h3>
              <p className="text-gray-600">خدمة توصيل موثوقة وسريعة إلى جميع أنحاء الرياض.</p>
            </div>
            <motion.div
              variants={fadeInUp}
              className="bg-white p-6 shadow-lg  text-center"
            >
              <FaHeadset className="text-floraPink text-4xl mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">دعم العملاء</h3>
              <p className="text-gray-600">فريق دعم متاح لمساعدتك في أي وقت.</p>
            </motion.div>
          </div>
        </motion.section>

      </div>
    </div>
  );
};

export default ContactUs;