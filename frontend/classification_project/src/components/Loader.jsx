import React from "react";

const Loader = () => {
  return (
    <div className="bg-slate-900 rounded-2xl p-10 flex flex-col items-center justify-center shadow-lg border border-slate-800">
      {/* Spinner */}
      <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>

      {/* Title */}
      <h2 className="text-white text-2xl font-bold mt-6">AI is Analysing...</h2>

      {/* Description */}
      <p className="text-gray-400 text-center mt-3">
        Please wait while the TensorFlow model predicts whether the uploaded
        image is a cat or a dog.
      </p>
    </div>
  );
};

export default Loader;
