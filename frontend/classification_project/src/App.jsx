import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Loader from "./components/Loader";
import Prediction from "./components/Prediction";
import UploadCard from "./components/UploadCard";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />

      <section className="bg-slate-950 py-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10">
          <UploadCard />
          <Prediction />
        </div>
      </section>
      <Loader />
      <Footer />
    </>
  );
}

export default App;
