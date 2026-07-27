import React from "react";
import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Project */}
          <div>
            <h2 className="text-2xl font-bold text-blue-500">
              Cat<span className="text-white">Vs</span>Dog
            </h2>

            <p className="mt-4 text-gray-400 leading-7">
              AI-powered image classification using TensorFlow, Flask and React.
            </p>
          </div>

          {/* Technologies */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Tech Stack
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>React JS</li>
              <li>Tailwind CSS</li>
              <li>Flask</li>
              <li>TensorFlow / Keras</li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">Connect</h3>

            <div className="flex gap-4">
              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noreferrer"
                className="bg-slate-800 p-3 rounded-full hover:bg-blue-600 transition"
              >
                <FaGithub size={22} />
              </a>

              <a
                href="https://linkedin.com/in/yourusername"
                target="_blank"
                rel="noreferrer"
                className="bg-slate-800 p-3 rounded-full hover:bg-blue-600 transition"
              >
                <FaLinkedin size={22} />
              </a>
            </div>
          </div>
        </div>

        <hr className="my-8 border-slate-800" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-gray-400">
            © 2026 Cat vs Dog Classifier. All Rights Reserved.
          </p>

          <p className="flex items-center gap-2 text-gray-400">
            Made with <FaHeart className="text-red-500" /> using React &
            TensorFlow
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
