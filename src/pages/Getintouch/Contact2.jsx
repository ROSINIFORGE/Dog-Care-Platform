import React from "react";
import { MdAddCall, MdMail } from "react-icons/md";

function Contact2() {
  return (
    <>
      <section className="w-full px-6 py-14">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10 md:gap-20">
          {/* Call Section */}
          <div className="text-center md:text-left">
            <MdAddCall className="text-5xl text-indigo-600 mx-auto md:mx-0 mb-2" />
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
              You Can Call Us At:
            </h1>
            <p className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-purple-500 hover:text-indigo-600 cursor-pointer transition-all mt-3">
              +1 123 456 7890
            </p>
          </div>

          {/* Email / Location Section */}
          <div className="text-center md:text-left">
            <MdMail className="text-5xl text-indigo-600 mx-auto md:mx-0 mb-2 cursor-pointer" />
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
              Or Visit Us At:
            </h1>
            <p className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-purple-500 hover:text-indigo-600 cursor-pointer transition-all mt-3">
              36 W, West Ave, NY
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact2;
