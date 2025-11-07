import React from "react";
import Cap from "../../assets/lovelove.webp";
import { FaInstagram } from "react-icons/fa";
import { AiOutlineFacebook } from "react-icons/ai";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";

function Comp4() {
  return (
    <>
     <div>
  <div
    className="w-full h-[20vh] sm:h-[40vh] bg-cover bg-center relative bg-fixed"
    style={{ backgroundImage: `url(${Cap})` }}
  >
    {/* Dark overlay for better text visibility */}
    <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center space-y-4 px-4">
      
      {/* Title */}
      <h1 className="text-3xl sm:text-4xl md:text-6xl font-black text-gray-100">
        Review Our Page
      </h1>

      {/* Social Icons */}
      <div className="flex justify-center items-center gap-4 sm:gap-6 text-gray-100 text-2xl sm:text-2xl cursor-pointer">
        <FaInstagram className="bg-black/70  transition-transform cursor-pointer hover:scale-125 "/>
        <AiOutlineFacebook className="bg-black/70 transition-transform cursor-pointer hover:scale-125 "/>
        <FaXTwitter className="bg-black/70  transition-transform cursor-pointer hover:scale-125 "/>
        <FaLinkedinIn className="bg-black/70  transition-transform cursor-pointer hover:scale-125 "/>
      </div>
    </div>
  </div>
</div>

    </>
  );
}

export default Comp4;
