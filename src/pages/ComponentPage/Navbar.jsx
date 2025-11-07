import { Link } from "react-router-dom";
import { SiDatadog } from "react-icons/si";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="w-full top-0 left-0 z-50  fixed  border-white/10 bg-indigo-950">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <SiDatadog className="text-4xl text-indigo-300" />
            <Link
              to="/"
              className="text-2xl font-extrabold text-white tracking-wide hover:text-indigo-300 transition-colors"
            >
              GigiHouse
            </Link>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex text-white text-lg gap-8 font-medium">
            <li>
              <Link
                to="/"
                className="hover:text-indigo-300 text-xl transition-colors duration-200"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/whoweare"
                className="hover:text-indigo-300 transition-colors duration-200"
              >
                Who We Are
              </Link>
            </li>
            <li>
              <Link
                to="/services"
                className="hover:text-indigo-300 transition-colors duration-200"
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                to="/getintouch"
                className="hover:text-indigo-300 transition-colors duration-200"
              >
                Get in Touch
              </Link>
            </li>
          </ul>

          {/* Mobile Icon */}
          <div
            className="md:hidden text-white text-3xl cursor-pointer"
            onClick={() => setOpen(!open)}
          >
            {open ? <FaTimes /> : <FaBars />}
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-black/80 backdrop-blur-md text-white fixed top-0 left-0 w-full h-screen flex flex-col justify-center items-center gap-8 text-xl transform transition-transform duration-500 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="hover:text-indigo-300"
        >
          Home
        </Link>
        <Link
          to="/whoweare"
          onClick={() => setOpen(false)}
          className="hover:text-indigo-300"
        >
          Who We Are
        </Link>
        <Link
          to="/services"
          onClick={() => setOpen(false)}
          className="hover:text-indigo-300"
        >
          Services
        </Link>
        <Link
          to="/getintouch"
          onClick={() => setOpen(false)}
          className="hover:text-indigo-300"
        >
          Get in Touch
        </Link>
      </div>
    </>
  );
};

export default Navbar;
