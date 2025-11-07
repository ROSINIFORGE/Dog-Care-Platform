import React from "react";
import { GiDogBowl } from "react-icons/gi";

function Contact() {
  return (
    <>
      <section className="w-full min-h-[70vh] flex flex-col md:flex-row justify-between items-center px-6 md:px-14 py-16 gap-10">
        {/* Heading */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left w-full md:w-1/2">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight mb-4">
            Get in Touch
          </h1>
          <GiDogBowl className="text-indigo-600 text-6xl sm:text-7xl md:text-8xl" />
        </div>

        {/* Right Text Section */}
        <div className="w-full md:w-1/2 space-y-4 text-center md:text-left">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
            You must be a treat, because every time I see you, my tail starts
            wagging.
          </h2>

          <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed">
            Dogs are often called “man’s best friend,” and for good reason.
            These loving, loyal, and intelligent animals have lived alongside
            humans for thousands of years, forming a bond unlike any other. Dogs
            come in many shapes, sizes, and breeds — from tiny Chihuahuas to
            majestic German Shepherds and gentle Golden Retrievers.
          </p>
        </div>
      </section>
    </>
  );
}

export default Contact;
