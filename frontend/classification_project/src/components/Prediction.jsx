import React from "react";
import { FaCat, FaDog, FaBrain } from "react-icons/fa";

const Prediction = ({ prediction, confidence }) => {
  return (
    <div className="bg-slate-900 rounded-2xl p-8 shadow-lg border border-slate-800">
      <div className="flex items-center gap-3 mb-6">
        <FaBrain className="text-blue-500 text-3xl" />
        <h2 className="text-2xl font-bold text-white">AI Prediction</h2>
      </div>

      <div className="flex justify-center my-8">
        {prediction === "Cat" ? (
          <FaCat className="text-8xl text-orange-400" />
        ) : prediction === "Dog" ? (
          <FaDog className="text-8xl text-yellow-400" />
        ) : (
          <FaBrain className="text-8xl text-blue-500" />
        )}
      </div>

      <h3 className="text-center text-3xl font-bold text-white">
        {prediction || "No Prediction Yet"}
      </h3>

      <p className="text-center text-gray-400 mt-2">
        Confidence: {confidence ? `${confidence}%` : "--"}
      </p>

      {/* Progress Bar */}
      <div className="w-full bg-slate-700 rounded-full h-3 mt-6 overflow-hidden">
        <div
          className="bg-blue-500 h-3 rounded-full transition-all duration-500"
          style={{ width: `${confidence}%` }}
        ></div>
      </div>

      <div className="flex justify-between text-sm text-gray-400 mt-2">
        <span>0%</span>
        <span>{confidence ? `${confidence}%` : "0%"}</span>
      </div>

      <div className="mt-8 bg-slate-800 rounded-lg p-4">
        <p className="text-gray-300">
          <span className="font-semibold text-green-400">Model Status:</span>{" "}
          Ready
        </p>

        <p className="text-gray-300 mt-2">
          <span className="font-semibold text-blue-400">Framework:</span>{" "}
          TensorFlow
        </p>
      </div>
    </div>
  );
};

export default Prediction;
