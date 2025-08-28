import React from "react";

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-r from-blue-50 to-indigo-50 min-h-screen flex items-center">
      <div className="container mx-auto px-6 lg:px-20 flex flex-col-reverse lg:flex-row items-center gap-10">
        
        {/* Text Content */}
        <div className="flex-1 flex flex-col gap-6">
          <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
            Shop the Best Products <br className="hidden sm:block" /> Anytime, Anywhere
          </h1>
          <p className="text-gray-700 text-lg sm:text-xl">
            Discover top-quality products at unbeatable prices. Fast delivery, easy returns, and amazing deals every day!
          </p>
          <div className="flex gap-4 mt-4">
            <a
              href="/login"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-medium hover:bg-blue-700 transition shadow-lg"
            >
              Login
            </a>
            <a
              href="#shop"
              className="bg-white border border-gray-300 text-gray-900 px-6 py-3 rounded-lg text-lg font-medium hover:bg-gray-100 transition shadow-md"
            >
              Shop Now
            </a>
          </div>
        </div>

        {/* Hero Image */}
        <div className="flex-1 flex justify-center items-center">
          <img
            src="https://images.unsplash.com/photo-1585238342024-78b30bcd497c?auto=format&fit=crop&w=800&q=80"
            alt="E-commerce Hero"
            className="rounded-xl shadow-2xl w-full max-w-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
