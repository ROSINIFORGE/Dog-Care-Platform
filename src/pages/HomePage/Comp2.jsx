import React from "react";
import Buddy from "../../assets/mages.jpg";

function Comp2() {
  return (
    <>
      <div className="w-full min-h-screen flex flex-col md:flex-row justify-center items-center bg-white overflow-hidden">
        {/* Left Side Image */}
        <div className="w-full md:w-5/12 flex justify-center">
          <img
            className="w-full h-[45vh] md:h-[95vh] object-cover rounded-full md:rounded-full"
            src={Buddy}
            alt="Buddy"
          />
        </div>

        {/* Right Side Content */}
        <div className="w-full md:w-7/12 px-5 sm:px-10 py-6 sm:py-10 text-center md:text-left">
          <h2 className="text-2xl sm:text-4xl font-bold text-gray-800 pb-3 sm:pb-6">
            Who Are We
          </h2>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight pb-4 sm:pb-8">
            Adventures with my loyal buddy..
          </h1>

          <p className="text-gray-700 text-sm sm:text-base leading-relaxed pb-6 sm:pb-10">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates
            officia, exercitationem sunt itaque at totam sapiente quam.
          </p>

          <div className="flex justify-center md:justify-start">
            <button className="bg-blue-950 text-white rounded-3xl py-3 px-8 sm:px-10 hover:bg-indigo-500 font-semibold hover:scale-105 transition-transform">
              Know More
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Comp2;
