import React from "react";
import bangel from "../../assets/bangel.jpg"
function Comp5() {
  return (
    <>
      <div className="w-full min-h-screen flex flex-col md:flex-row justify-center items-center px-6 md:px-20 py-10 bg-white">
  {/* Left content section */}
  <div className="w-full md:w-1/2 text-center md:text-left mb-10 md:mb-0">
    <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold pb-6 leading-snug">
      A wagging tail is a universal language of happiness.
    </h1>
    <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
      Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
       Possimus cum error nostrum natus fugit suscipit deserunt,
      delectus sequi id perferendis repellat recusandae ea architecto.
    </p>
  </div>

  {/* Right image section */}
  <div className="w-full md:w-1/2 flex justify-center md:justify-end">
    <img
      src={bangel}
      alt="Dog"
      className="w-3/4 sm:w-2/3 md:w-full  object-contain rounded-2xl "
    />
  </div>
</div>

      
    </>
  );
}

export default Comp5;
