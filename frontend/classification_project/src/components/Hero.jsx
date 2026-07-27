import React from "react";
import { FaArrowRight } from "react-icons/fa";
import heroImage from "../assets/cat_dog.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-[90vh] bg-slate-950 text-white flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Side */}
        <div>
          <span className="bg-blue-600 px-4 py-2 rounded-full text-sm">
            TensorFlow + Flask + React
          </span>

          <h1 className="text-5xl md:text-6xl font-bold mt-6 leading-tight">
            Cat vs Dog
            <span className="text-blue-500"> Image Classifier</span>
          </h1>

          <p className="text-gray-400 mt-6 text-lg leading-8">
            Upload an image and let our AI model determine whether it's a cat or
            a dog within seconds using Deep Learning.
          </p>

          <div className="flex gap-4 mt-8">
            <a
              href="#predict"
              className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg flex items-center gap-2 transition"
            >
              Try Now
              <FaArrowRight />
            </a>

            <a
              href="#about"
              className="border border-gray-600 hover:border-blue-500 px-6 py-3 rounded-lg transition"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">
          <img src={heroImage} alt="AI Hero" className="w-full max-w-md" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
