import React, { useState } from "react";
import porscheCars from "../../data/porscheCars.json";
import astonMartinCars from "../../data/astonMartinCars.json";
import lamborghiniCars from "../../data/lamborghiniCars.json";
import mercedesCars from "../../data/mercedesCars.json";
import rollsRoyceCars from "../../data/rollsRoyceCars.json";
import bmwCars from "../../data/bmwCars.json";

const CompareCars = () => {
  const allBrands = [
    { name: "Porsche", data: porscheCars },
    { name: "Aston Martin", data: astonMartinCars },
    { name: "Lamborghini", data: lamborghiniCars },
    { name: "Mercedes-Benz", data: mercedesCars },
    { name: "Rolls-Royce", data: rollsRoyceCars },
    { name: "BMW", data: bmwCars },
  ];

  const [car1, setCar1] = useState({ make: "", model: "", year: "" });
  const [car2, setCar2] = useState({ make: "", model: "", year: "" });
  const [showComparison, setShowComparison] = useState(false);

  const getModels = (make) => {
    const brand = allBrands.find((b) => b.name === make);
    return brand ? brand.data : [];
  };

  const getYears = (make, model) => {
    const cars = getModels(make);
    const matched = cars.find((c) => c.name === model);
    return matched ? [matched.year] : [];
  };

  const getCar = (make, model) => {
    return getModels(make).find((c) => c.name === model);
  };

  const getCarImage = (make, model) => {
    const matched = getCar(make, model);
    return matched?.mainImage || matched?.image || "/assets/default.jpg";
  };

  const handleCompare = () => {
    if (car1.make && car1.model && car2.make && car2.model) {
      setShowComparison(true);
    }
  };

  const car1Data = getCar(car1.make, car1.model);
  const car2Data = getCar(car2.make, car2.model);

  const formatPrice = (price) => {
    return isNaN(price) || price === "POA" || price === "Sold" || price === "Under offer"
      ? price
      : `£${parseInt(price).toLocaleString()}`;
  };

  return (
    <div className="min-h-screen bg-gray-100 pt-28 px-6 md:px-16 font-sans">
      <h1 className="text-4xl md:text-6xl font-bold text-center mb-16 text-gray-900">
        Compare Cars
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {[{ car: car1, setCar: setCar1 }, { car: car2, setCar: setCar2 }].map((entry, idx) => (
          <div key={idx} className="bg-white rounded-3xl shadow-md overflow-hidden">
            <div className="bg-black h-64 flex items-center justify-center">
              <img
                src={getCarImage(entry.car.make, entry.car.model)}
                alt={`Car ${idx + 1}`}
                className="h-56 object-contain"
              />
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Add {idx === 0 ? "first" : "second"} car</h2>
              <div className="space-y-4">
                <select
                  value={entry.car.make}
                  onChange={(e) => entry.setCar({ make: e.target.value, model: "", year: "" })}
                  className="w-full border border-gray-300 p-3 rounded-md text-base"
                >
                  <option value="">Choose a make</option>
                  {allBrands.map((brand, index) => (
                    <option key={index} value={brand.name}>
                      {brand.name}
                    </option>
                  ))}
                </select>

                <select
                  value={entry.car.model}
                  onChange={(e) => entry.setCar((prev) => ({ ...prev, model: e.target.value, year: "" }))}
                  className="w-full border border-gray-300 p-3 rounded-md text-base"
                  disabled={!entry.car.make}
                >
                  <option value="">Choose a model</option>
                  {getModels(entry.car.make).map((car, index) => (
                    <option key={index} value={car.name}>
                      {car.name}
                    </option>
                  ))}
                </select>

                <select
                  value={entry.car.year}
                  onChange={(e) => entry.setCar((prev) => ({ ...prev, year: e.target.value }))}
                  className="w-full border border-gray-300 p-3 rounded-md text-base"
                  disabled={!entry.car.model}
                >
                  <option value="">Choose a year</option>
                  {getYears(entry.car.make, entry.car.model).map((year, index) => (
                    <option key={index} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-12">
        <button
          onClick={handleCompare}
          className="bg-black text-white px-10 py-4 text-lg font-semibold rounded-md shadow hover:bg-gray-800 transition"
        >
          Compare Now
        </button>
      </div>

      {showComparison && car1Data && car2Data && (
        <div className="mt-20 bg-white rounded-xl shadow p-8">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">Comparison Results</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left border-collapse">
              <thead>
                <tr className="border-b bg-gray-200">
                  <th className="p-4 text-xl font-semibold">Spec</th>
                  <th className="p-4 text-xl font-semibold text-center">{car1Data.name}</th>
                  <th className="p-4 text-xl font-semibold text-center">{car2Data.name}</th>
                </tr>
              </thead>
              <tbody className="text-lg">
                <CompareRow
                  label="Image"
                  val1={<img src={getCarImage(car1.make, car1.model)} alt={car1Data.name} className="h-40 mx-auto" />}
                  val2={<img src={getCarImage(car2.make, car2.model)} alt={car2Data.name} className="h-40 mx-auto" />}
                />
                <CompareRow label="Brand" val1={car1.make} val2={car2.make} />
                <CompareRow label="Year" val1={car1Data.year} val2={car2Data.year} />
                <CompareRow label="Color" val1={car1Data.color} val2={car2Data.color} />
                <CompareRow label="Engine" val1={car1Data.engine} val2={car2Data.engine} />
                <CompareRow label="Transmission" val1={car1Data.transmission} val2={car2Data.transmission} />
                <CompareRow label="Fuel" val1={car1Data.fuel} val2={car2Data.fuel} />
                <CompareRow label="Mileage" val1={car1Data.mileage} val2={car2Data.mileage} />
                <CompareRow label="Price" val1={formatPrice(car1Data.price)} val2={formatPrice(car2Data.price)} />
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

const CompareRow = ({ label, val1, val2 }) => (
  <tr className="border-b hover:bg-gray-50">
    <td className="p-4 font-medium align-middle">{label}</td>
    <td className="p-4 text-center align-middle">{val1 || "—"}</td>
    <td className="p-4 text-center align-middle">{val2 || "—"}</td>
  </tr>
);

export default CompareCars;