import React from "react";
import tenten from "../../assets/tenten.jpg"
const Compt1 = () => {
  return (
    <>
      <div className="w-full min-h-screen bg-white px-4 py-10">
        {/* Heading */}
        <h1 className="text-4xl sm:text-6xl font-extrabold text-gray-900 text-center sm:text-left mb-10">
          Who We Are
        </h1>

        {/* Content Section */}
        <section className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-16">
          {/* Image */}
          <img
            src={tenten}
            alt="owners"
            className="w-full md:w-[45%] h-[260px] md:h-[450px] object-cover rounded-xl"
          />

          {/* Text Area */}
          <div className="w-full md:w-[50%]">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-indigo-900 leading-relaxed">
              Founded by Jessica and Lucas in 2009, Woofs & Purrs is a dedicated
              team of pet-loving caretakers and trainers.
            </h1>

            <p className="text-sm sm:text-base text-gray-600 mt-4 leading-relaxed">
              A dog’s wagging tail, playful energy, and warm eyes can instantly
              brighten someone’s day. They teach us kindness, patience, and
              loyalty by always being there when we need them.
            </p>
          </div>
        </section>
      </div>
    </>
  );
};

export default Compt1;
