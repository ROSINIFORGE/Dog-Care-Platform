import React from "react";

function Component1() {
  return (
    <section className="w-full min-h-[80vh] flex flex-col md:flex-row items-center justify-between  from-indigo-50 to-white px-6 sm:px-10 md:px-20 py-12 md:py-20 gap-10">
      {/* Left Section - Title */}
      <div className="md:w-1/2 text-center md:text-left space-y-4">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-black drop-shadow-sm">
          What We Do
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-600 font-medium max-w-md mx-auto md:mx-0">
          We bring happiness to every tail wag and paw step — making your furry
          friends feel loved, cared for, and fabulous!
        </p>
      </div>

      {/* Right Section - Quotes */}
      <div className="md:w-1/2 bg-white rounded-2xl shadow-xl p-6 sm:p-8 border border-gray-100">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-indigo-800 mb-3 text-center md:text-left">
          “You’re paws-itively adorable.”
        </h2>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-indigo-800 mb-4 text-center md:text-left">
          Your dog’s new best friend!
        </h2>

        <div className="space-y-3 text-gray-700 text-base sm:text-lg leading-relaxed">
          <p>🐾 Are you a dog walker? Because you just walked into my heart.</p>
          <p>
            🐶 I must be a golden retriever, because I’m totally fetching you.
          </p>
          <p>❤️ Are you a vet? Because you just cured my loneliness.</p>
          <p>🐕 Do you believe in puppy love, or should I bark again?</p>
        </div>
      </div>
    </section>
  );
}

export default Component1;
