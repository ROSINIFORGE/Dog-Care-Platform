import React from "react";
import daidara from "../../assets/daidara.webp"
function Compt2() {
  return (
    <section className="w-full min-h-screen flex flex-col md:flex-row items-center gap-10 md:gap-0 px-5 sm:px-8 py-16">
      {/* Left Content */}
      <div className="md:w-1/2 text-center md:text-left space-y-4">
        <h1 className="text-3xl sm:text-5xl md:text-7xl font-extrabold text-black leading-tight">
          Hola! Meet the Founders
        </h1>
      </div>

      {/* Right Image + Text */}
      <div className="md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
        <img
          src={daidara}
          alt="Dog"
          className="w-full sm:w-[85%] rounded-xl mb-6"
        />

        <p className="text-xl sm:text-2xl md:text-3xl text-indigo-900 font-bold">
          We Are Jessica & Lucas :
        </p>

        <p className="text-gray-600 font-normal text-sm sm:text-base md:text-lg mt-3 max-w-[500px] leading-relaxed">
          We provide premium pet sitting, grooming, training & more. Your furry
          friend deserves the best! We fetch the best care for your pets. I must
          be a golden retriever, because I’m totally fetching you. Are you a
          vet? Because you just cured my loneliness.
        </p>
      </div>
    </section>
  );
}

export default Compt2;
