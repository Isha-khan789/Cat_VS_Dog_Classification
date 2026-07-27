import React from "react";
import { FaGithub } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="w-full bg-slate-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div>
          <h1 className="text-2xl font-bold text-blue-500">
            Cat<span className="text-white">Vs</span>Dog
          </h1>
        </div>

        {/* Navigation Links */}
        <ul className="hidden md:flex items-center gap-8 text-gray-300 font-medium">
          <li>
            <a href="#home" className="hover:text-blue-400 transition">
              Home
            </a>
          </li>

          <li>
            <a href="#predict" className="hover:text-blue-400 transition">
              Predict
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-blue-400 transition">
              About
            </a>
          </li>
        </ul>

        {/* GitHub Button */}
        <a
          href="https://github.com/yourusername"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition"
        >
          <FaGithub size={20} />
          <span className="hidden sm:block">GitHub</span>
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
