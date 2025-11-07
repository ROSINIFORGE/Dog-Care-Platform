import React from "react";
import gamora from "../../assets/gamora.webp"
function Compt5() {
  return (
    <>
      <div className="w-full min-h-screen px-6 sm:px-10 py-14">
        {/* ---Top Section--- */}
        <section className="flex flex-col md:flex-row justify-between items-center gap-10">
          <img
            src={gamora}
            alt="owners"
            className="w-52 h-52 sm:w-72 sm:h-72 md:w-96 md:h-96 object-cover rounded-full shadow-lg"
          />

          <div className="text-center md:text-left max-w-lg space-y-4">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-black">
              Clark Foster
            </h1>
            <p className="font-extrabold text-xl sm:text-2xl text-indigo-900">
              Dog Trainer
            </p>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              A dog’s wagging tail, playful energy, and warm eyes can instantly
              brighten someone’s day. They teach us kindness, patience, and
              loyalty by always being there when we need them.
            </p>
          </div>
        </section>

        {/* ---Bottom Section--- */}
        <section className="mt-20 text-center flex justify-center">
          <div className="max-w-3xl space-y-6">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900">
              Wish to Take a Trial?
            </h1>
            <p className="text-gray-700 text-sm sm:text-base font-medium leading-relaxed px-2">
              Service dogs support people with disabilities, rescue dogs save
              lives during disasters, and therapy dogs bring comfort to those
              who feel lonely or stressed.
            </p>
            <button className="bg-purple-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-full transition-transform hover:scale-105 cursor-pointer">
              Schedule A Meet
            </button>
          </div>
        </section>
      </div>
    </>
  );
}

export default Compt5;
