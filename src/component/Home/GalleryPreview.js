import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";

const GalleryPreview = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Enhanced parallax effects
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.4, 0.6]);

  return (
    <section
      ref={containerRef}
      className="relative h-[75vh] w-full overflow-hidden mt-12"
    >
      {/* Parallax Background */}
      <motion.div
        style={{ y: backgroundY, scale: imageScale }}
        className="absolute inset-0 z-0 overflow-hidden"
      >
        <div className="relative w-full h-[130%] -top-[15%]">
          <img
            src="https://res.cloudinary.com/dswehdo2v/image/upload/v1742712482/Burgundy-and-rose-gold_gbb3mp.jpg"
            alt="معرض الأناقة"
            className="w-full h-full object-cover brightness-75 transition-transform duration-1000"
            loading="lazy"
          />
          <motion.div
            style={{ opacity: overlayOpacity }}
            className="absolute inset-0 bg-gradient-to-b from-floraPink/60 via-black/30 to-black/40"
          />
        </div>
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y: contentY }}
        className="relative z-10 h-full flex items-center justify-center"
      >
        <div className="container mx-auto px-6">
          <div className="max-w-3xl text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-floraPeach mb-6 font-cairo drop-shadow-md"
            >
              أناقة خالدة
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
              className="text-lg sm:text-xl md:text-2xl text-floraPeach/90 mb-8 leading-relaxed font-cairo drop-shadow-sm"
            >
              استمتع بتجربة مجموعتنا المختارة بعناية من التصاميم الراقية التي تحول المساحات إلى بيئات استثنائية.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block"
            >
            <Link to="gallery">
              <button className="px-10 py-4 bg-floraPeach text-floraPink rounded-full text-lg md:text-xl font-semibold hover:bg-white hover:text-floraPink transition-all duration-300 shadow-lg hover:shadow-xl font-cairo">
                استكشف المعرض
              </button>
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-floraPeach/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/50 to-transparent" />
      <div className="absolute top-10 left-10 w-16 h-16 border-2 border-floraPeach/30 rounded-full opacity-50" />
      <div className="absolute bottom-10 right-10 w-12 h-12 border-2 border-floraPeach/30 rounded-full opacity-50" />
    </section>
  );
};

export default GalleryPreview;