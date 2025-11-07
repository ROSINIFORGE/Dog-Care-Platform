import React from "react";
import bangel from "../../assets/bangel.jpg"
function Component2() {
  return (
    <section className="w-full min-h-screen via-white to-indigo-50 flex flex-col md:flex-row justify-between items-center px-4 sm:px-6 md:px-20 py-10 md:py-16 overflow-hidden">
      {/* Left Content */}
      <div className="w-full md:w-1/2 mb-10 md:mb-0 text-center md:text-left">
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-4">
          A wagging tail is a
          <span className="text-indigo-800"> universal language</span> of
          happiness.
        </h1>

        <p className="text-sm sm:text-base md:text-xl text-gray-700 leading-relaxed mb-6 px-2 sm:px-0">
          Dogs speak with their hearts — spreading joy, comfort, and loyalty
          everywhere they go. Discover how a simple wag can brighten your world
          and fill it with love.
        </p>

        <button className="px-5 sm:px-6 py-2 sm:py-3 bg-purple-500 text-white rounded-full shadow-md hover:bg-indigo-700 transition-all duration-300 cursor-pointer text-sm sm:text-base">
          Learn More
        </button>
      </div>

      {/* Right Image */}
      <div className="w-full md:w-1/2 flex justify-center md:justify-end">
        <div className="relative w-[90%] sm:w-[80%] md:w-[90%]">
          <div className="absolute -inset-2 sm:-inset-4 bg-indigo-200/60 rounded-3xl blur-xl"></div>
          <img
            src={bangel}
            alt="Dog"
            className="relative w-full object-cover rounded-3xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}

export default Component2;
