import React from "react";
import { FaCloudUploadAlt } from "react-icons/fa";
import { useState } from "react";

const UploadCard = () => {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const predictImage = () => {
    console.log("Predict clicked");
  };
  return (
    <section id="predict" className="bg-slate-950 text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center">Upload Your Image</h2>

        <p className="text-center text-gray-400 mt-3">
          Upload a cat or dog image and let AI classify it.
        </p>

        <div className="mt-14 grid lg:grid-cols-2 gap-10">
          {/* Upload Card */}

          <div className="bg-slate-900 rounded-2xl p-8 shadow-lg">
            <label
              htmlFor="image"
              className="border-2 border-dashed border-blue-500 rounded-xl h-80 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-800 transition"
            >
              {preview ? (
                <img
                  src={preview}
                  alt="preview"
                  className="h-full w-full object-cover rounded-xl"
                />
              ) : (
                <>
                  <FaCloudUploadAlt className="text-6xl text-blue-500" />

                  <h3 className="mt-5 text-xl font-semibold">Drag & Drop</h3>

                  <p className="text-gray-400 mt-2">or click to upload</p>
                </>
              )}
            </label>

            <input
              type="file"
              id="image"
              hidden
              accept="image/*"
              onChange={handleImage}
            />

            <button
              onClick={predictImage}
              className="w-full mt-8 bg-blue-600 hover:bg-blue-700 py-4 rounded-xl font-semibold transition"
            >
              {loading ? "Predicting..." : "Predict Image"}
            </button>
          </div>

          {/* Right Side */}

          <div className="bg-slate-900 rounded-2xl flex items-center justify-center shadow-lg">
            <div className="text-center">
              <h3 className="text-2xl font-bold">AI Prediction</h3>

              <p className="text-gray-400 mt-4">
                Upload an image to see the prediction.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UploadCard;
