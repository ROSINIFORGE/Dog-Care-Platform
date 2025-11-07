import React from "react";
import { FaPaw } from "react-icons/fa";
import Client1 from "../../assets/card1.jpg"
import Client2 from "../../assets/card5.jpg"
import Client3 from "../../assets/card1.jpg"
import Client4 from "../../assets/card4.jpg"
import img6 from "../../assets/person5.jpg"
import img7 from "../../assets/shina.jpg"
import img8 from "../../assets/person1.jpg"

function Comp6() {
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

  const testimonials = [
    {
      img: img6,
      text: "They took care of my pet like family. Highly recommended!",
    },
    {
      img: img7,
      text: "Amazing service and friendly staff! My pet loved it.",
    },
    {
      img: img8,
      text: "Very professional and caring team. Trustworthy service!",
    },
  ];

  return (
    <>
      {/* -------- Services Section -------- */}
      <section className="w-full min-h-screen  from-blue-200 to-white  flex flex-col items-center px-6 py-20">
        <div className="items-center mb-14">
          <div className="flex justify-center mb-3">
            <FaPaw className="text-indigo-600 text-5xl " />
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-800 mb-5 pl-10 items-center">
            Our Services
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Professional care to keep your pets happy & healthy
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 w-full max-w-7xl">
          {services.map((item, i) => (
            <div
              key={i}
              className="bg-white shadow-xl rounded-2xl overflow-hidden group transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-500 group-hover:text-black transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-gray-600 mt-2 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* -------- Testimonials Section -------- */}
      <section className="w-full bg-white flex flex-col items-center px-6 py-20">
        <div className="text-center mb-10">
          <h4 className="text-2xl sm:text-3xl font-bold text-pink-800">
            Testimonials
          </h4>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900">
            Happy Faces
          </h1>
          <p className="max-w-2xl mx-auto text-gray-600 mt-3 text-sm sm:text-base">
            Loved by thousands of pet parents who trust our friendly team.
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center gap-8 px-6 w-full max-w-6xl">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-gray-600 rounded-2xl shadow-xl p-6 text-center w-full sm:w-[95%] md:w-1/3 transition-transform duration-300 hover:scale-105"
            >
              <img
                src={t.img}
                alt="Customer"
                className="h-20 w-20 object-cover mx-auto rounded-full mb-4 border-2 border-white"
              />
              <p className="text-white text-sm leading-relaxed">“{t.text}”</p>
            </div>
          ))}
        </div>
      </section>

      {/* -------- CTA Section -------- */}
      <section className="w-full bg-gray-100 px-6 py-20 text-center flex justify-center items-center">
        <div className="max-w-3xl space-y-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900">
            Wish to Take a Trial?
          </h1>
          <p className="text-gray-700 font-medium">
            Service dogs support people with disabilities, rescue dogs save
            lives during disasters, and therapy dogs bring comfort to those who
            feel lonely or stressed.
          </p>
          <button className="bg-purple-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-full transition-transform hover:scale-105 cursor-pointer">
            Schedule A Meet
          </button>
        </div>
      </section>
    </>
  );
}

export default Comp6;
