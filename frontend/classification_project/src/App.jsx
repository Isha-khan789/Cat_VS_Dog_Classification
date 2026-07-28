import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Loader from "./components/Loader";
import Prediction from "./components/Prediction";
import UploadCard from "./components/UploadCard";
import Footer from "./components/Footer";
import API from "./api/api";

function App() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [prediction, setPrediction] = useState("");
  const [confidence, setConfidence] = useState(0);
  const [loading, setLoading] = useState(false);
  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };
  const predictImage = async () => {
    if (!image) {
      alert("Please select an image first.");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("image", image);

    try {
      const response = await API.post("/predict", formData);

      setPrediction(response.data.prediction);
      setConfidence(response.data.confidence);

      console.log(response.data);
    } catch (error) {
      console.error(error);
      alert("Prediction failed.");
    }

    setLoading(false);
  };
  return (
    <>
      <Navbar />
      <Hero />

      <section className="bg-slate-950 py-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10">
          <UploadCard
            preview={preview}
            handleImage={handleImage}
            predictImage={predictImage}
            loading={loading}
          />

          {loading ? (
            <Loader />
          ) : (
            <Prediction prediction={prediction} confidence={confidence} />
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default App;
