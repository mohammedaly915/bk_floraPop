import React from "react";

const Gallery = () => {
  const images = [
    "https://res.cloudinary.com/dswehdo2v/image/upload/v1742712482/Cheers-Birthday-Balloon-Bouquet_s7aql1.jpg",
    "https://res.cloudinary.com/dswehdo2v/image/upload/v1742712484/87FAE9BF-3EB0-44CE-B88B-5679EE605DD1_700x700_uwiamq.jpg",
    "https://res.cloudinary.com/dswehdo2v/image/upload/v1742712482/Cheers-Birthday-Balloon-Bouquet_s7aql1.jpg",
    "https://res.cloudinary.com/dswehdo2v/image/upload/v1742543976/WhatsApp_Image_2025-03-21_at_01.23.51_ac44a55e_jwm9rw.jpg",
    "https://res.cloudinary.com/dswehdo2v/image/upload/v1742712482/Cheers-Birthday-Balloon-Bouquet_s7aql1.jpg",
    "https://res.cloudinary.com/dswehdo2v/image/upload/v1742336668/0007275_gold-balloons-confetti-cake-topper-birthday-flowers_qel4sh.jpg",
    "https://res.cloudinary.com/dswehdo2v/image/upload/v1742546893/61oRglzG7bL._AC_UF894_1000_QL80__f6edvr.jpg",
    "https://res.cloudinary.com/dswehdo2v/image/upload/v1742543976/WhatsApp_Image_2025-03-21_at_01.23.51_ac44a55e_jwm9rw.jpg",
    "https://res.cloudinary.com/dswehdo2v/image/upload/v1742712482/Cheers-Birthday-Balloon-Bouquet_s7aql1.jpg",
    "https://res.cloudinary.com/dswehdo2v/image/upload/v1742546893/61oRglzG7bL._AC_UF894_1000_QL80__f6edvr.jpg",
    "https://res.cloudinary.com/dswehdo2v/image/upload/v1742543976/WhatsApp_Image_2025-03-21_at_01.23.51_ac44a55e_jwm9rw.jpg",
    "https://res.cloudinary.com/dswehdo2v/image/upload/v1742712482/Cheers-Birthday-Balloon-Bouquet_s7aql1.jpg",
  ];

  return (
    <div className=" container mx-auto p-4">
      <h1 className="text-4xl font-bold text-floraPink mb-8 text-center">Gallery</h1>
      <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
      {images.map((src, index) => (
          <div key={index} className="break-inside-avoid">
              <img
                src={src}
                alt={`Unsplash ${index}`}
                className="w-full rounded-lg shadow-lg hover:opacity-90 transition duration-300 ease-in-out"
              />
            </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
