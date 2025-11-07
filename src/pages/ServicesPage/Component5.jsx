import React from "react";
import { FaPaw } from "react-icons/fa";

function Component5() {
  return (
    <>
      {/* Hero Section */}
      <section className="w-full min-h-screen  from-indigo-50 to-white flex flex-col justify-center items-center text-center px-5 py-20">
        <FaPaw className="text-indigo-600 text-6xl mb-4" />

        <h1 className="text-2xl sm:text-4xl font-extrabold mb-2 text-gray-800">
          Case Study:
        </h1>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-indigo-900 mb-5">
          Rocky Likes To Play On Greens
        </h2>

        <p className="text-gray-600 text-sm sm:text-lg max-w-2xl leading-relaxed">
          Rem ridi culus pharetra eligendi labore nulla explicabo sem! Modi ipsa,
          dolores cupiditate molestias dis animi, facilisis habitant! Fringilla
          pulvinar ducimus metus nulla explicabo sem!
        </p>

        {/* Video Box */}
        <div className="mt-10 w-full max-w-3xl rounded-2xl overflow-hidden shadow-lg border border-gray-200">
          <video className="w-full h-56 sm:h-96 object-cover" controls>
            <source
              src="src/assets/Hailuo_Video_Ultra-realistic 4K cinematic v_440173891732893697.mp4"
              type="video/mp4"
            />
          </video>
        </div>
      </section>

      {/* Cards Section */}
      <div className="flex flex-col justify-center items-center gap-8 w-full px-5 pb-16">

        {/* CARD TEMPLATE */}
        {[
          "Consequuntur pulvinar, fringilla ducimus facilisis habitant?",
          "Irure erure fringilla metus nulla explicabo sem?",
          "Molestias animi, consequuntur pulvinar facilisis ducimus?"
        ].map((title, i) => (
          <div
            key={i}
            className="bg-indigo-200 rounded-xl shadow-lg w-full sm:w-[80%] md:w-[65%] lg:w-[55%] p-6 sm:p-10 hover:scale-105 transition-transform duration-300"
          >
            <h1 className="text-lg sm:text-2xl font-bold text-gray-900 text-center mb-4">
              {title}
            </h1>

            <p className="text-gray-800 text-base sm:text-lg leading-relaxed text-center">
              Rem ridi culus pharetra eligendi labore nulla explicabo sem! Modi
              ipsa, dolores cupiditate molestias dis animi, consequuntur
              pulvinar, fringilla ducimus facilisis habitant, irure erure?
              Fringilla metus nulla expli cabo sem.
            </p>
          </div>
        ))}
      </div>
    </>
  );
}

export default Component5;
