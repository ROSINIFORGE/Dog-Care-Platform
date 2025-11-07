import React from "react";
import { FaLocationDot } from "react-icons/fa6";
import daidara from "..//..//assets/daidara.webp"
function Contact3() {
  return (
    <>
      <div className="px-4">
        {/* Form + Image */}
        <div className="flex flex-col lg:flex-row justify-center items-center gap-10 py-10">
          {/* Image */}
          <section className="w-full lg:w-1/2 flex justify-center">
            <img
              src={daidara}
              alt="Dog"
              className="w-full max-w-md rounded-xl"
            />
          </section>

          {/* Form */}
          <section className="w-full lg:w-1/2 bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-3xl md:text-4xl font-semibold mb-5">
              Send Us a Message
            </h2>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="border p-3 w-full rounded"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="border p-3 w-full rounded"
              />
              <input
                type="text"
                placeholder="Subject"
                className="border p-3 w-full rounded"
              />
              <textarea
                placeholder="Feedback"
                className="border p-3 w-full rounded h-32"
              ></textarea>

              <button className="bg-purple-500 text-white w-full md:w-auto px-8 py-2 rounded-full hover:bg-indigo-600 text-xl cursor-pointer">
                Send
              </button>
            </form>
          </section>
        </div>

        {/* Location */}
        <h1 className="text-4xl md:text-5xl flex justify-center items-center gap-3 font-bold mb-4">
          Location <FaLocationDot className="text-indigo-600" />
        </h1>

        <div className="flex justify-center p-20">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15697.925625386833!2d78.7898292445985!3d10.383286335879516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00782d25029679%3A0x4503e2d3b4a3897f!2sPudukkottai%2C%20Tamil%20Nadu%20622003%2C%20India!5e0!3m2!1sen!2sus!4v1760078208534!5m2!1sen!2sus"
            className="w-full md:w-[90%] h-[40vh] md:h-[60vh] rounded-2xl shadow-md "
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </>
  );
}

export default Contact3;
