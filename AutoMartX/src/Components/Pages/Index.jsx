import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "../Nav/Nav";
import CarCard from "../Common/CarCard";
import carData from "../../data/carData.json";
import latestCars from "../../data/latestCars.json";

const brands = [
  "Porsche",
  "BMW",
  "Ferrari",
  "Mercedes",
  "Audi",
  "Tesla",
  "Rolls Royce",
];

const Index = () => {
  const [selectedBrand, setSelectedBrand] = useState("");

  useEffect(() => {
    const getCookie = (name) => {
      const match = document.cookie.match(
        new RegExp("(^| )" + name + "=([^;]+)")
      );
      return match ? match[2] : null;
    };
    if (!getCookie("cookieAccepted")) {
      document.getElementById("cookieBanner")?.classList.remove("hidden");
    }
  }, []);

  const acceptCookies = () => {
    document.cookie =
      "cookieAccepted=true; max-age=" + 60 * 60 * 24 * 365 + "; path=/";
    document.getElementById("cookieBanner")?.classList.add("hidden");
  };

  return (
    <div className="bg-base-100 font-sans pb-20 text-gray-900">
      <Navbar />

      {/* Hero Section */}
      <section className="hero h-[100vh] relative text-white">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover absolute top-0 left-0 z-0"
        >
          <source src="/assets/hero_video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black opacity-60 z-10" />

        <div className="relative z-20 flex flex-col items-center justify-center text-center h-full px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl font-extrabold mb-6 text-center"
          >
            Experience the Future of Driving
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <Link
              to="/inventory"
              className="bg-white text-black px-8 py-2 rounded-full text-lg shadow-md 
              hover:scale-105 hover:bg-gray-200 hover:shadow-xl transition transform duration-300 font-serif"
            >
              Discover More
            </Link>
          </motion.div>
        </div>
      </section>
     

      {/* Welcome Section */}
      <section className="text-center py-16 px-6 md:px-24 bg-white text-gray-700">
        <h2 className="text-sm md:text-base tracking-widest uppercase font-light mb-4">
          Welcome to
        </h2>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-widest text-black mb-8">
          AutoMartX
        </h1>
        <p className="max-w-3xl mx-auto mb-6">
          We are a family run business, an independent luxury car dealership
          established in 1994 with a curated selection of the latest supercars,
          luxury SUVs and modern performance cars for sale.
        </p>
        <p className="max-w-3xl mx-auto">
          We pride ourselves on preparing and presenting them to the very
          highest standards whilst our long-serving staff are dedicated to
          building relationships and ensuring the experience of buying or
          selling supercars is always an enjoyable, seamless and secure
          process.
        </p>
      </section>

       <section className="bg-black py-20 px-6 text-center">
  <h2 className="text-white text-2xl md:text-3xl font-medium tracking-wide mb-12">
    Official Dealer of
  </h2>
  <div className="flex flex-wrap items-center justify-center max-w-7xl mx-auto divide-x divide-gray-600">
    <div className="px-10">
      <img
        src="/assets/DEALER_HOME/Aston-Martin-logo.png"
        alt="Aston Martin"
        className="h-20 md:h-24 object-contain"
      />
    </div>
    <div className="px-10">
      <img
        src="/assets/DEALER_HOME/BMW-logo.png"
        alt="BMW"
        className="h-20 md:h-24 object-contain"
      />
    </div>
    <div className="px-10">
      <img
        src="/assets/DEALER_HOME/mercedes-benz-logo.png"
        alt="Mercedes-Benz"
        className="h-20 md:h-24 object-contain"
      />
    </div>
    <div className="px-10">
      <img
        src="/assets/DEALER_HOME/Lamborghini-logo.png"
        alt="Lamborghini"
        className="h-20 md:h-24 object-contain"
      />
    </div>
    <div className="px-10">
      <img
        src="/assets/DEALER_HOME/Rolls-Royce-Logo.png"
        alt="Rolls Royce"
        className="h-20 md:h-24 object-contain"
      />
    </div>
    <div className="px-10">
      <img
        src="/assets/DEALER_HOME/Porsche-logo.png"
        alt="Porsche"
        className="h-20 md:h-24 object-contain"
      />
    </div>
  </div>
</section>

<section className="bg-gray-100 py-16 px-4">
  <div className="w-full max-w-4xl mx-auto overflow-hidden shadow-lg border border-gray-300">
    <div className="relative h-[550px] w-full">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute w-full h-full object-cover"
      >
        <source src="/assets/main blueprint video.mp4" type="video/mp4" />
      </video>
      
    </div>
  </div>
</section>

      {/* Latest Arrivals */}
      <section className="py-16 bg-gray-50 px-4 sm:px-6 md:px-10">
        <h2 className="text-3xl font-bold text-center mb-10">Latest Arrivals</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {latestCars.map((car) => (
            <CarCard key={car.id} {...car} />
          ))}
        </div>
      </section>
    {/* Embedded Video Section (taller, centered, no radius) */}



      

      {/* Testimonials */}
      <section className="py-16 bg-black text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10">
            What Our Customers Say
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              "The team was super helpful and delivery was quick!",
              "I found my dream car without breaking the bank.",
              "Smooth experience from test drive to purchase.",
              "Truly premium service — they exceeded expectations!",
              "Love the support and attention to detail. Highly recommended!",
              "Buying my car was so easy and stress-free here.",
            ].map((quote, index) => (
              <div
                key={index}
                className="card bg-white shadow-lg border p-6 hover:shadow-xl text-gray-800"
              >
                <p className="text-base italic">"{quote}"</p>
                <div className="mt-4 font-semibold text-right">– Customer</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cookie Banner */}
      <div
        id="cookieBanner"
        className="fixed bottom-0 w-full bg-amber-100 border-t border-amber-300 text-amber-900 px-6 py-4 hidden z-[9999]"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm">
            We use cookies to improve your experience on AutoMartX. By using
            our site, you accept our{" "}
            <a href="#" className="underline font-medium">
              cookie policy
            </a>
          </p>
          <button
            onClick={acceptCookies}
            className="btn btn-sm bg-amber-800 text-white hover:bg-amber-700"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
};

export default Index;
