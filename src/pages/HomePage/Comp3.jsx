import React from "react";
import { FaLocationDot } from "react-icons/fa6";
import blacky from "../../assets/blacky.png"
function Comp3() {
  return (
    <>
      <div className="min-h-[80vh] flex flex-col md:flex-row justify-center items-center px-6 md:px-20 py-10">
        {/* Left side content */}
        <div className="w-full md:w-7/12 text-center md:text-left mb-10 md:mb-0">
          <div className="text-5xl md:text-6xl text-blue-800 flex justify-center md:justify-start  ">
            <FaLocationDot className="cursor-pointer hover:scale-105 transition-transform "/>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold py-6 leading-snug">
            A dog will teach you unconditional love.
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-gray-700 py-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque
            doloribus culpa tempora enim corrupti praesentium, ab similique
            libero.
          </p>

          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 mt-6">
            <button className="bg-fuchsia-950 text-white font-semibold py-3 px-6 rounded-3xl hover:bg-indigo-500 hover:scale-105 transition-transform cursor-pointer ">
              Google Play
            </button>
            <button className="bg-green-950 text-white font-semibold py-3 px-6 rounded-3xl hover:bg-indigo-500 hover:scale-105 transition-transform cursor-pointer ">
              Google Play
              App Store
            </button>
          </div>
        </div>

        {/* Right side image */}
        <div className="w-full md:w-5/12 flex justify-center md:justify-end">
          <img
            src={blacky}
            alt="dog"
            className="w-3/4 sm:w-2/3 md:w-full h-auto object-contain"
          />
        </div>
      </div>
    </>
  );
}

export default Comp3;
