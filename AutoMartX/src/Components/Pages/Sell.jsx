import React from "react";
import Navbar from "../Nav/Nav";
import Footer from "../Footer/Footer";

const Sell = () => {
  return (
    <div className="bg-white text-black font-sans">
      <Navbar />

      {/* Hero Section */}
      <div className="relative bg-cover bg-center h-[700px]" style={{ backgroundImage: "url('/assets/Sell/hero.jpg')" }}>
        <div className="absolute inset-0 bg-black bg-opacity-60 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-white text-3xl md:text-4xl font-semibold mb-4 tracking-widest">SELL YOUR CAR</h1>
          <div className="w-16 h-1 bg-white mb-6"></div>
          <p className="text-white max-w-3xl text-sm md:text-base leading-relaxed">
            At AutoMartX we are prolific buyers of the world’s finest supercars, performance cars and luxury SUVs.
          </p>
          <p className="text-white max-w-3xl text-sm md:text-base mt-2 leading-relaxed">
            We specialise in exceptionally high specification, low mileage examples as well as the latest and rarest models so if you are looking to sell your supercar or luxury car then please fill out the form below and one of our buyers will be in touch.
          </p>
        </div>
      </div>

      {/* Full Form Section Overlapping Hero */}
      <div className="relative z-10 -mt-40 px-4 mb-20">
        <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-lg p-10">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-widest text-center mb-2">GET A VALUATION</h2>
          <div className="w-20 h-1 bg-black mx-auto mb-6"></div>
          <p className="text-gray-700 text-center mb-4">Please fill out your car details below.</p>
          <p className="text-gray-600 text-sm text-center mb-10">
            Please note, we are specifically looking for low mileage (ideally under 25,000 miles) and high specification cars of a similar calibre to our stock list. We are not able to provide valuations for all cars.
          </p>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input type="text" placeholder="Full Name *" className="border p-3 rounded" required />
            <input type="email" placeholder="Email Address *" className="border p-3 rounded" required />
            <input type="tel" placeholder="Phone Number *" className="border p-3 rounded" required />
            <input type="text" placeholder="Location / City" className="border p-3 rounded" />
            <input type="text" placeholder="Car Make *" className="border p-3 rounded" required />
            <input type="text" placeholder="Car Model *" className="border p-3 rounded" required />
            <input type="number" placeholder="Mileage *" className="border p-3 rounded" required />
            <input type="text" placeholder="Year *" className="border p-3 rounded" required />
            <input type="text" placeholder="Color" className="border p-3 rounded" />
            <input type="text" placeholder="Registration Number" className="border p-3 rounded" />
            <textarea placeholder="Additional Details" className="border p-3 rounded col-span-1 md:col-span-2" rows="4" />
            <button type="submit" className="bg-black text-white py-3 rounded col-span-1 md:col-span-2 hover:bg-gray-800 transition">
              Submit Valuation Request
            </button>
          </form>
        </div>
      </div>

      
    </div>
  );
};

export default Sell;
