import React from "react";
import Dog from "../../assets/dogfull.jpg";

function Comp1() {
  return (
    <>
      <div
        className="relative w-full min-h-screen bg-cover bg-center flex items-center px-4 sm:px-10 text-white"
        style={{ backgroundImage: `url(${Dog})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Content */}
        <div className="relative max-w-3xl space-y-4 sm:space-y-6">
          <p className="text-sm sm:text-lg font-light leading-relaxed">
            A dog is the only thing on earth that loves you more than you love
            yourself.
          </p>

          <h1 className="text-2xl sm:text-4xl md:text-6xl font-extrabold leading-tight">
            Animals have come to mean so much in our lives.
          </h1>

          <h2 className="text-lg sm:text-2xl md:text-4xl font-bold text-cyan-400">
            Call — 1234 5678 1311
          </h2>
        </div>
      </div>
    </>
  );
}

export default Comp1;

