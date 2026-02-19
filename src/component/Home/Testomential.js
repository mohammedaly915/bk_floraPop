import React, { useState } from "react";
import { motion } from "framer-motion";

// Sample testimonial data in Arabic
const testimonials = [
  {
    id: 1,
    quote: "هذا المنتج غير حياتي! خدمة وجودة مذهلة.",
    author: "جين دو",
    role: "عميلة سعيدة",
  },
  {
    id: 2,
    quote: "أفضل تجربة حصلت عليها مع أي شركة. أوصي بها بشدة!",
    author: "جون سميث",
    role: "صاحب عمل",
  },
  {
    id: 3,
    quote: "دعم رائع وميزات مذهلة. 10/10!",
    author: "إيميلي جونسون",
    role: "مصممة",
  },
];

const TestimonialSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const buttonVariants = {
    hover: { scale: 1.1, transition: { duration: 0.3 } },
    tap: { scale: 0.95 },
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-extrabold text-center mb-16 text-floraPink font-cairo"
        >
          ماذا يقول عملاؤنا
        </motion.h2>

        {/* Slider Container */}
        <div className="relative">
          {/* Testimonial Card */}
          <motion.div
            key={currentIndex}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className="bg-white p-8 md:p-12 rounded-xl  text-center max-w-3xl mx-auto  "
          >
            <p className="text-gray-700 text-lg md:text-xl italic mb-6 leading-relaxed font-cairo">
              "{testimonials[currentIndex].quote}"
            </p>
            <h3 className="text-xl md:text-2xl font-semibold text-floraPink mb-2 font-cairo">
              {testimonials[currentIndex].author}
            </h3>
            <p className="text-gray-500 text-sm md:text-base font-cairo">
              {testimonials[currentIndex].role}
            </p>
          </motion.div>

          {/* Navigation Buttons */}
          <motion.button
            onClick={prevSlide}
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            className="absolute top-1/2 -left-16 md:-left-20 transform -translate-y-1/2 p-3 rounded-full bg-floraPink/10 hover:bg-floraPink/20 transition-colors"
          >
            <svg className="w-6 h-6 text-floraPink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </motion.button>
          <motion.button
            onClick={nextSlide}
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            className="absolute top-1/2 -right-16 md:-right-20 transform -translate-y-1/2 p-3 rounded-full bg-floraPink/10 hover:bg-floraPink/20 transition-colors"
          >
            <svg className="w-6 h-6 text-floraPink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </motion.button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-8  gap-[5px]">
          {testimonials.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentIndex(index)}
              whileHover={{ scale: 1.2 }}
              className={`w-3 h-3 rounded-full transition-colors ${
                currentIndex === index ? "bg-floraPink" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSlider;