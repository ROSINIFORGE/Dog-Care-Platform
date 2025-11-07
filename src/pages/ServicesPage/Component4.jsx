import React from "react";
import { FaDog, FaHome, FaWalking } from "react-icons/fa";

function Component4() {
  return (
    <>
      {/* Top Section */}
      <div className="w-full py-16 bg-indigo-50 text-center">
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold flex items-center justify-center gap-3 mb-10">
          <FaDog className="text-indigo-700" /> Pricing Plans
        </h1>

        {/* Dog Walking Card */}
        <div className="bg-white shadow-lg rounded-3xl p-6 max-w-xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold flex items-center justify-center gap-2 mb-2">
            <FaHome className="text-indigo-400 text-3xl" />
            Dog Walking
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Rem ridi culus pharetra eligendi labore nulla. Explicabo sem! Modi
            ipsa, dolores cupiditate elementum molestias.
          </p>

          <div className="mt-6 space-y-4">
            <div className="flex justify-between text-lg font-bold">
              <span>Group Walk (Max Dogs🐾)</span>
              <span>$25/hr</span>
            </div>
            <div className="flex justify-between text-lg font-bold">
              <span>Solo Walk (Training 🤠)</span>
              <span>$20/hr</span>
            </div>
          </div>
        </div>

        {/* Pet Sitting Card */}
        <div className="bg-white shadow-lg rounded-3xl p-6 max-w-xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold flex items-center justify-center gap-2 mb-2">
            <FaWalking className="text-indigo-400 text-3xl" />
            Pet Sitting
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Rem ridi culus pharetra eligendi labore nulla explicabo sem! Modi
            ipsa, dolores cupiditate molestias.
          </p>

          <div className="mt-6 space-y-4">
            <div className="flex justify-between text-lg font-bold">
              <span>Dog/Cat Sitting 🦮</span>
              <span>$20/hr</span>
            </div>
            <div className="flex justify-between text-lg font-bold">
              <span>Pet Pop (Lovely 💖)</span>
              <span>$15/hr</span>
            </div>
          </div>
        </div>
      </div>

      {/* Trial Section */}
      <section className="w-full min-h-[50vh] flex items-center justify-center bg-indigo-50 px-6 py-14 text-center">
        <div className="flex flex-col items-center space-y-6 max-w-lg">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900">
            Wish to Take a Trial?
          </h1>
          <p className="text-gray-700 text-sm sm:text-base">
            Service dogs support people with disabilities, rescue dogs save
            lives, and therapy dogs bring comfort & love.
          </p>
          <button className="bg-purple-500 text-white font-bold py-3 px-8 rounded-3xl hover:bg-indigo-600 transition-transform hover:scale-105">
            Schedule A Meet
          </button>
        </div>
      </section>
    </>
  );
}

export default Component4;
