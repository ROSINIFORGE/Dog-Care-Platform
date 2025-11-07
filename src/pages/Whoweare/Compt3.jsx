import React from "react";
import { GiJumpingDog } from "react-icons/gi";
import gara from "../../assets/gara.jpg"
const Compt3 = () => {
  return (
    <>
      {/* Top Section */}
      <section className="w-full min-h-[70vh] flex flex-col md:flex-row justify-between items-center px-5 sm:px-10 py-10">
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold flex items-center gap-4 text-center md:text-left mb-6 md:mb-0">
          <GiJumpingDog className="text-4xl sm:text-5xl md:text-6xl text-indigo-500" />
          Our Team Members
        </h1>

        <div className="text-center md:text-left max-w-xl">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-indigo-600 mb-3">
            They All Joined Us!
          </h1>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Dogs are often called “man’s best friend,” and for good reason...
            Each breed has its own personality, strengths, and traits, but all
            dogs share one thing in common: unconditional love.
          </p>
        </div>
      </section>

      {/* Image + Text Section */}
      <section className="w-full flex flex-col md:flex-row justify-between items-center px-5 sm:px-10 py-10">
        <img
          src={gara}
          alt="trainer"
          className="rounded-full w-48 h-48 sm:w-64 sm:h-64 object-cover mb-6 md:mb-0"
        />

        <div className="text-center md:text-left max-w-lg">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-black">
            Clark Foster
          </h1>
          <p className="font-bold text-lg sm:text-2xl text-indigo-900 mt-2">
            Dog Trainer
          </p>
          <p className="text-gray-600 text-sm sm:text-base mt-4 leading-relaxed">
            They are more than just pets; dogs are protectors, companions,
            helpers, and even therapists... Service dogs support people with
            disabilities and therapy dogs bring comfort.
          </p>
        </div>
      </section>
    </>
  );
};

export default Compt3;
