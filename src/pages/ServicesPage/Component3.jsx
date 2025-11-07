import React from "react";
import { FaPaw } from "react-icons/fa";
import Client1 from "../../assets/card1.jpg"
import Client2 from "../../assets/card5.jpg"
import Client3 from "../../assets/card1.jpg"
import Client4 from "../../assets/card4.jpg"
function Component3() {
  const services = [
     {
       title: "Pet Sitting",
       img: Client1,
       desc: "Reliable sitting services ensuring your pets are cared for while you’re away.",
     },
     {
       title: "Pet Minding",
       img: Client2,
       desc: "Full attention & affection for your pets like our own.",
     },
     {
       title: "Pet Training",
       img: Client3,
       desc: "Help pets learn good habits & social skills from experts.",
     },
     {
       title: "Grooming",
       img: Client4,
       desc: "Premium grooming to keep pets clean & confident.",
     },
   ];
  return (
    <section className="w-full min-h-screen  from-blue-50 to-white flex flex-col items-center justify-center px-6 py-20">
      {/* Section Header */}
      <div className="text-center mb-14">
        <div className="flex justify-center mb-3">
          <FaPaw className="text-indigo-600 text-5xl " />
        </div>
        <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-800 mb-3">
          Our Pet Care Services
        </h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          We provide the best services to keep your pets happy, healthy, and loved.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 w-full max-w-7xl">
        {services.map((card, index) => (
          <div
            key={index}
            className="relative bg-white  rounded-2xl overflow-hidden group transform transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
          >
            {/* Image */}
            <div className="relative w-full h-64 overflow-hidden">
              <img
                src={card.img}
                alt={card.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0  from-black/40  opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-2xl font-semibold text-gray-800 mb-2 group-hover:text-black  duration-300">
                {card.title}
              </h3>
              <p className="text-gray-600 text-base leading-relaxed">
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Component3;