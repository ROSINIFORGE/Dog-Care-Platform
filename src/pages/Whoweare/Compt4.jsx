import React from "react";
import menato from "../../assets/menato.webp"
function Compt4() {
  return (
    <section className="w-full min-h-[60vh] flex flex-col md:flex-row justify-between items-center px-6 sm:px-10 py-14 gap-10">
      {/* Left Content */}
      <div className="text-center md:text-left max-w-xl">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-black leading-tight mb-4">
          Hola! Meet the Founders
        </h1>

        <p className="text-lg sm:text-xl text-indigo-900 font-bold mb-2">
          Valencia Ken:
        </p>

        <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
          We provide premium pet sitting, grooming, training & more. Your furry
          friend deserves the best! We fetch the best care for your furry
          companion. We care with heart just like you do 🤎🐾.
        </p>
      </div>

      {/* Right Image */}
      <div className="flex justify-center">
        <img
          src={menato}
          alt="Dog"
          className="w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 object-cover rounded-full shadow-xl"
        />
      </div>
    </section>
  );
}

export default Compt4;
