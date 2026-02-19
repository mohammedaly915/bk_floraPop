import React from "react";
import { FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const hoverScale = {
  hover: { scale: 1.05, transition: { duration: 0.3 } },
};

// Color definitions
const textColor = "text-white";
const linkColor = "text-white";
const linkHoverColor = "hover:text-floraPeach";

// Component: Brand & Contact
const BrandContact = () => (
  <motion.div variants={fadeInUp} className="space-y-6 text-center md:text-right">
    <h3 className="text-4xl font-extrabold bg-gradient-to-r from-floraPeach via-white to-floraPeach bg-clip-text text-transparent font-cairo">
      فلورا بوب
    </h3>
    <p className={`${textColor} text-sm md:text-base opacity-80 font-cairo leading-relaxed`}>
      نصنع لحظات سحرية بفن البالونات والأناقة الزهرية منذ 2020
    </p>

    <SocialLinks />

    
  </motion.div>
);

// Component: Additional Links
const AdditionalLinks = () => (
  <motion.div variants={fadeInUp} className="space-y-6 text-center">
    <h4 className="text-xl font-semibold text-floraPeach font-cairo">معلومات إضافية</h4>
    <ul className="space-y-4 text-sm md:text-base">
      <li>
        <a href="/about" className={`${linkColor} ${linkHoverColor} transition-colors font-cairo`}>
          من نحن
        </a>
      </li>
      <li>
        <a href="/shipping" className={`${linkColor} ${linkHoverColor} transition-colors font-cairo`}>
          سياسة الشحن
        </a>
      </li>
      <li>
        <a href="/returns" className={`${linkColor} ${linkHoverColor} transition-colors font-cairo`}>
          الإرجاع والاستبدال
        </a>
      </li>
    </ul>
  </motion.div>
);

// Component: Social Links
const SocialLinks = () => (
  <motion.div
    className="flex justify-center gap-8 mb-5"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={{
      visible: { transition: { staggerChildren: 0.1 } },
    }}
  >
    {[
      { Icon: FaWhatsapp, href: "https://wa.me/966551234567" },
      { Icon: FaInstagram, href: "https://instagram.com/florapop_sa" },
      { Icon: FaTiktok, href: "https://tiktok.com/@florapop_sa" },
    ].map(({ Icon, href }, index) => (
      <motion.a
        key={index}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        variants={hoverScale}
        whileHover="hover"
        className="p-2 bg-white/10 rounded-[10px] hover:bg-floraPeach transition-all duration-300 shadow-md hover:shadow-lg"
      >
        <Icon className="w-6 h-6 text-floraPeach" />
      </motion.a>
    ))}
  </motion.div>
);

// Component: Payment Methods
const PaymentMethods = () => (
  <div className="space-y-6">
    <h4 className="text-lg font-semibold text-floraPeach font-cairo">طرق الدفع</h4>
    <div className="flex justify-center gap-8">
    <motion.img
          variants={hoverScale}
        whileHover="hover"
          src="https://res.cloudinary.com/dswehdo2v/image/upload/v1742519053/tabby-logo-1_ws6jwc.png"
          alt="Tabby"
          className="h-[20px]"
          loading="lazy"
        />
      <motion.img
          variants={hoverScale}
        whileHover="hover"
          src="https://res.cloudinary.com/dswehdo2v/image/upload/v1742789870/purepng.com-visa-logologobrand-logoiconslogos-251519938794uqvcz_upj6ac.png"
          alt="Visa"
          className="h-[20px]"
          loading="lazy"
        />

      
    </div>
  </div>
);

// Component: Copyright
const Copyright = () => (
  <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm">
    <p className={`${textColor} opacity-80 font-cairo`}>
      © {new Date().getFullYear()} فلورا بوب. جميع الحقوق محفوظة.
    </p>
    <div className="flex gap-6">
      {["سياسة الخصوصية", "شروط الخدمة", "الأسئلة الشائعة"].map((link) => (
        <a
          key={link}
          href="#"
          className={`${linkColor} ${linkHoverColor} transition-colors font-cairo`}
        >
          {link}
        </a>
      ))}
    </div>
  </div>
);
const NewSletter = () => (
 <motion.div variants={fadeInUp} className="space-y-6 text-center md:text-left">
 <h4 className="text-xl font-semibold text-floraPeach font-cairo">اشترك في النشرة الإخبارية</h4>
 <form className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
   <input
     type="email"
     placeholder="بريدك الإلكتروني"
     className="w-full sm:w-64 px-4 py-3 rounded-[10px] bg-white/10 border border-floraPeach/20 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-floraPeach transition-all font-cairo"
   />
   <button
     type="submit"
     className="px-6 py-3 bg-floraPeach text-floraPink rounded-full font-semibold hover:bg-floraPeach/90 transition-all shadow-md hover:shadow-lg font-cairo"
   >
     اشترك
   </button>
 </form>
</motion.div>
);

// Main Component: Footer
const Footer = () => (
  <footer className="relative bg-gradient-to-b from-floraPink to-floraPink/90 text-white pt-20 pb-10 overflow-hidden">
    {/* Decorative Background */}
    <div className="absolute inset-0 pointer-events-none opacity-40 bg-[url('https://res.cloudinary.com/dswehdo2v/image/upload/v1742285190/29275_b3mrjy.png')] bg-repeat" />

    <div className="container mx-auto px-6">
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          visible: { transition: { staggerChildren: 0.2 } },
        }}
      >
        <BrandContact />
        <AdditionalLinks />
      </motion.div>


      <motion.div
        className="border-t border-floraPeach/20 pt-5 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
      >
        <div className="flex flex-col gap-8">
          <Copyright />
          <PaymentMethods />
        </div>
      </motion.div>
    </div>

  </footer>
);

export default Footer;