import { SiDatadog } from "react-icons/si";
import { IoLogoYoutube } from "react-icons/io5";
import { FaInstagramSquare } from "react-icons/fa";
import { FaFacebookSquare } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import loco from "../../assets/mara.jpg"

const Home = () => {
  return (
    <>
      <section className="min-h-[70vh] w-full bg-indigo-50">
        {/* Logo Image */}
        <div className="flex justify-center items-center mt-5">
          <img
            src={loco}
            alt="dog"
            className="w-32 h-32 rounded-full object-cover"
          />
        </div>

        {/* Main Info */}
        <div className="flex flex-col md:flex-row md:justify-between gap-6 px-5 py-10 text-center md:text-left">
          {/* Logo */}
          <div className="flex gap-2 justify-center md:justify-start items-center">
            <SiDatadog className="text-4xl text-indigo-500" />
            <h1 className="text-3xl font-bold">GigiHouse</h1>
          </div>

          {/* Text + Quote */}
          <div className="text-xl font-bold">
            hello@example.com
            <p className="text-lg font-medium mt-2">
              Are you a dog sitter? Because I’d trust you with my heart. 🐶💖
            </p>
          </div>

          {/* Contact + Socials */}
          <div className="text-center md:text-right">
            <p className="font-bold text-2xl">Call: 123 456 7890</p>
            <div className="flex justify-center md:justify-end gap-3 text-3xl p-5 text-indigo-500">
              <IoLogoYoutube className="hover:scale-110 cursor-pointer" />
              <FaInstagramSquare className="hover:scale-110 cursor-pointer" />
              <FaFacebookSquare className="hover:scale-110 cursor-pointer" />
              <FaSquareXTwitter className="hover:scale-110 cursor-pointer" />
            </div>
          </div>
        </div>

        <hr />

        {/* Footer */}
        <footer className="p-5">
          <p className="text-lg font-semibold flex flex-col md:flex-row md:justify-between text-center">
            Copyright © 2025 Pet Services
            <span>Powered by Pet Services</span>
          </p>
        </footer>
      </section>
    </>
  );
};

export default Home;
