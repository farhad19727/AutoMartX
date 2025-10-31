import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../Nav/Nav";
import Footer from "../Footer/Footer";
import Slider from "react-slick";

import porscheCars from "../../data/porscheCars.json";
import astonMartinCars from "../../data/astonMartinCars.json";
import lamborghiniCars from "../../data/lamborghiniCars.json";
import mercedesCars from "../../data/mercedesCars.json";
import rollsRoyceCars from "../../data/rollsRoyceCars.json";
import bmwCars from "../../data/bmwCars.json";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const allCars = {
  porsche: porscheCars,
  astonmartin: astonMartinCars,
  lamborghini: lamborghiniCars,
  mercedesbenz: mercedesCars,
  rollsroyce: rollsRoyceCars,
  bmw: bmwCars,
};

const CarDetails = () => {
  const { brand, slug } = useParams();
  const navigate = useNavigate();

  const brandKey = brand?.toLowerCase().replace(/\s+/g, "");
  const brandCars = allCars[brandKey] || [];
  const car = brandCars.find((c) => c.slug === slug);

  const [nav1, setNav1] = useState(null);
  const [nav2, setNav2] = useState(null);

  if (!car) return <div className="p-10 text-center">Car not found</div>;

  return (
    <>
      <Navbar />
      <div className="bg-white min-h-screen font-sans pt-28 px-4 md:px-16 pb-16">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Image Gallery */}
          <div className="lg:w-2/3 w-full">
            <Slider asNavFor={nav2} ref={(slider1) => setNav1(slider1)} arrows={false}>
              {(car.images || [car.mainImage]).map((img, idx) => (
                <div key={idx}>
                  <img src={img} alt={`Image ${idx + 1}`} className="w-full h-[500px] object-cover" />
                </div>
              ))}
            </Slider>
            <Slider
              asNavFor={nav1}
              ref={(slider2) => setNav2(slider2)}
              slidesToShow={4}
              swipeToSlide={true}
              focusOnSelect={true}
              className="mt-4"
            >
              {(car.images || [car.mainImage]).map((img, idx) => (
                <div key={idx} className="px-2">
                  <img src={img} alt={`Thumb ${idx + 1}`} className="h-24 object-cover border border-gray-300" />
                </div>
              ))}
            </Slider>
          </div>

          {/* Car Details */}
          <div className="lg:w-1/3 w-full space-y-6">
            <h1 className="text-3xl mb-4 uppercase">{car.name}</h1>
            <div className="space-y-3 text-gray-800 text-lg">
              <Info label="Price" value={car.price} />
              <Info label="Colour" value={car.color} />
              <Info label="Interior" value={car.interior} />
              <Info label="Year" value={car.year} />
              <Info label="Mileage" value={car.mileage} />
              <Info label="Engine" value={car.engine} />
              <Info label="Transmission" value={car.transmission} />
              <Info label="Body Style" value={car.bodyStyle} />
              <Info label="Fuel" value={car.fuel} />
            </div>
            <div className="space-y-3 pt-6">
              <button
                onClick={() => navigate(`/reservenow/${brand}/${slug}`)}
                className="w-full bg-black text-white py-3 text-lg hover:bg-gray-900 transition"
              >
                Reserve Now
              </button>
              <Button text="Request A Finance Quote" />
              <Button text="Share" />
            </div>
          </div>
        </div>

        {/* Key Info and Video */}
        <div className="mt-20 flex flex-col lg:flex-row gap-10 items-start">
          <div className="lg:w-1/2 w-full">
            <h2 className="text-2xl font-normal inline-block pb-2">Key Info</h2>
            <div className="border-b border-black mb-10 text-center"></div>
            <ul className="list-disc pl-6 space-y-3 text-3xl text-xl text-left font-light">
              {(car.keyInformation || []).map((info, idx) => (
                <li key={idx}>{info}</li>
              ))}
            </ul>
          </div>
          {car.video && (
            <div className="lg:w-1/2 w-full aspect-video">
              <iframe
                src={`${car.video}?autoplay=1&modestbranding=1&showinfo=0&controls=0&rel=0`}
                title="Car Video"
                frameBorder="0"
                allow="autoplay; encrypted-media"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          )}
        </div>

        {/* Options */}
        {car.options && (
          <div className="mt-24">
            <div className="border-b border-black mb-10 text-center">
              <h2 className="text-2xl font-normal inline-block pb-2">Options</h2>
            </div>
            <ul className="list-disc pl-6 grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-4 text-xl text-left font-light">
              {car.options.map((option, idx) => (
                <li key={idx}>{option}</li>
              ))}
            </ul>
            <div className="mt-16 border-t border-black w-full"></div>
          </div>
        )}

        {/* Overview */}
        {car.overview && (
          <div
            className="mt-24 bg-black text-white md:flex items-center"
            style={{
              backgroundImage: "url(/assets/PorscheCar/Porche911GT3Touring(992)GreyMetalic/overview.jpg)",
              backgroundSize: "cover",
              backgroundPosition: "right",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div className="w-full md:w-1/2 p-10 md:p-20 bg-black/80">
              <h2 className="text-3xl mb-6 tracking-widest">MODEL OVERVIEW</h2>
              <p className="text-xl leading-relaxed text-gray-100 font-light">{car.overview}</p>
            </div>
            <div className="hidden md:block md:w-1/2" />
          </div>
        )}

        {/* Technical Data */}
        {car.technicalData && (
          <div className="mt-24">
            <h2 className="text-3xl mb-6 text-center tracking-widest font-normal">TECHNICAL DATA</h2>
            <div className="grid grid-cols-3 text-center font-light text-base mb-4">
              <div className="bg-gray-200 py-2 tracking-widest uppercase">Performance</div>
              <div className="bg-gray-800 text-white py-2 tracking-widest uppercase">Dimensions</div>
              <div className="bg-black text-white py-2 tracking-widest uppercase">Economy</div>
            </div>
            <div className="grid md:grid-cols-3 gap-10 text-lg">
              {/* Performance */}
              <ul className="space-y-2 font-light">
                <li className="flex justify-between"><span>■ (0 - 62 MPH)</span><span>{car.technicalData.performance?.acceleration}</span></li>
                <li className="flex justify-between"><span>■ BHP</span><span>{car.technicalData.performance?.bhp}</span></li>
                <li className="flex justify-between"><span>■ MAXIMUM SPEED</span><span>{car.technicalData.performance?.topSpeed}</span></li>
                <li className="flex justify-between"><span>■ ENGINE CAPACITY:</span><span>{car.technicalData.performance?.engineCapacity}</span></li>
              </ul>
              {/* Dimensions */}
              <ul className="space-y-2 font-light">
                <li className="flex justify-between"><span>■ HEIGHT</span><span>{car.technicalData.dimensions?.height}</span></li>
                <li className="flex justify-between"><span>■ LENGTH</span><span>{car.technicalData.dimensions?.length}</span></li>
                <li className="flex justify-between"><span>■ WIDTH</span><span>{car.technicalData.dimensions?.width}</span></li>
              </ul>
              {/* Economy */}
              <ul className="space-y-2 font-light">
                <li className="flex justify-between"><span>■ CO2</span><span>{car.technicalData.economy?.co2}</span></li>
                <li className="flex justify-between"><span>■ MPG</span><span>{car.technicalData.economy?.mpg}</span></li>
              </ul>
            </div>
          </div>
        )}

        {/* Journalist Reviews */}
        {car.journalistReviews && car.journalistReviews.length > 0 && (
          <section className="relative mt-32">
            <div className="relative z-10 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
              <h2 className="text-3xl md:text-4xl tracking-widest text-center font-normal uppercase mb-12">
                What the Journalists Say
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {car.journalistReviews.map((review, index) => {
                  const bgClasses = [
                    "bg-[#DADADA] text-black",
                    "bg-[#4B4B4B] text-white",
                    "bg-black text-white",
                  ];
                  return (
                    <div
                      key={index}
                      className={`p-8 rounded-sm shadow-lg ${bgClasses[index % bgClasses.length]}`}
                      style={{ marginBottom: "-4rem" }}
                    >
                      <div className="text-6xl font-light leading-none mb-6">“”</div>
                      <p className="text-base font-light leading-relaxed mb-6">{review.quote}</p>
                      <div className="uppercase tracking-wide text-sm font-semibold">{review.source}</div>
                      <hr className="mt-6 border-t border-white/50" />
                    </div>
                  );
                })}
              </div>
            </div>
            <div
              className="h-[300px] bg-cover bg-center mt-[-120px]"
              style={{ backgroundImage: `url(${car.mainImage})` }}
            ></div>
          </section>
        )}
      </div>
      <Footer />
    </>
  );
};

const Info = ({ label, value }) => (
  <div className="flex justify-between border-b py-2">
    <span className="uppercase">{label}:</span>
    <span>{value || "-"}</span>
  </div>
);

const Button = ({ text }) => (
  <button className="w-full bg-black text-white py-3 text-lg hover:bg-gray-900 transition">
    {text}
  </button>
);

export default CarDetails;
