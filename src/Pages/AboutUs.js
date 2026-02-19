import React from "react";

// Placeholder image paths (replace with actual paths or generated images)
const headerBg = "https://res.cloudinary.com/dswehdo2v/image/upload/v1742712482/Cheers-Birthday-Balloon-Bouquet_s7aql1.jpg"; // Background image for header
const storyImage = "https://res.cloudinary.com/dswehdo2v/image/upload/v1742712482/Cheers-Birthday-Balloon-Bouquet_s7aql1.jpg"; // Image for "Our Story" section
const missionImage = "https://res.cloudinary.com/dswehdo2v/image/upload/v1742712482/Cheers-Birthday-Balloon-Bouquet_s7aql1.jpg"; // Image for "Our Mission" section

const AboutUs = () => {
  return (
    <div className="">
      {/* Header Section with Background Image */}
      <header
        className="relative bg-cover bg-center h-96 flex items-center justify-center"
        style={{ backgroundImage: `url(${headerBg})` }}
      >
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl  font-bold text-white mb-4">
            About FloraPop
          </h1>
          <p className="text-lg md:text-xl text-white max-w-2xl mx-auto">
            Where flowers and balloons bloom into moments of magic and joy.
          </p>
        </div>
      </header>

      {/* Intro Section */}
      <section className="container mx-auto px-4 md:px-8 py-16">
        <p className="text-lg md:text-xl text-gray-600 text-center max-w-3xl mx-auto leading-relaxed">
          At FloraPop, we believe that every celebration deserves a touch of wonder. Our passion for
          flowers, balloons, and gifts drives us to craft experiences that don’t just decorate—they
          inspire, connect, and create memories that last a lifetime.
        </p>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 md:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Our Story Section with Image */}
          <div className="bg-white p-8 rounded-lg shadow-lg transform transition-all duration-500 hover:shadow-xl">
            <img
              src={storyImage}
              alt="A vibrant balloon bouquet with flowers"
              className="w-full h-64 object-cover rounded-lg mb-6"
            />
            <h2 className="text-2xl md:text-3xl font-semibold text-floraPink mb-4">Our Story</h2>
            <p className="text-gray-700 mb-4">
              FloraPop was born from a childhood dream—where balloons weren’t just decorations, but
              symbols of joy, and flowers were whispers of nature’s beauty. Our founder grew up
              enchanted by the magic of celebrations, and today, we bring that same wonder to life.
            </p>
            <p className="text-gray-700">
              From humble beginnings, we’ve grown into a team of artists who pour love into every
              petal and balloon, crafting designs that turn ordinary moments into extraordinary
              memories.
            </p>
          </div>

          {/* Our Mission Section with Image */}
          <div className="bg-white p-8 rounded-lg shadow-lg transform transition-all duration-500 hover:shadow-xl">
            <img
              src={missionImage}
              alt="A stunning floral arrangement with balloons"
              className="w-full h-64 object-cover rounded-lg mb-6"
            />
            <h2 className="text-2xl md:text-3xl font-semibold text-floraPink mb-4">Our Mission</h2>
            <p className="text-gray-700 mb-4">
              Our mission is to make every occasion unforgettable with the artistry of flowers and the
              playful spirit of balloons. We create high-quality, innovative designs that reflect your
              unique style, whether it’s a grand celebration or a heartfelt gesture.
            </p>
            <p className="text-gray-700">
              At FloraPop, we’re not just about decorations—we’re about creating moments of joy that
              bloom in your heart forever.
            </p>
          </div>
        </div>
      </div>

      {/* Closing Section */}
      <section className="container mx-auto px-4 md:px-8 py-16 text-center max-w-4xl">
        <h3 className="text-2xl md:text-3xl font-serif text-floraPink mb-6">
          Why FloraPop?
        </h3>
        <p className="text-gray-600 text-lg leading-relaxed mb-8">
          We’re here to bring magic to your moments, blending the elegance of flowers with the
          whimsy of balloons. Every design is a celebration of life’s beauty, crafted with care to
          make your occasions truly special.
        </p>
        <a
          href="/contact-us"
          className="inline-block bg-floraPink text-white py-3 px-6 rounded-full hover:bg-floraPinkDark transition-colors duration-300"
        >
          Get in Touch
        </a>
      </section>
    </div>
  );
};

export default AboutUs;