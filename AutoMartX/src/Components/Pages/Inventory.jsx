import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Nav/Nav";
import Footer from "../Footer/Footer";
import CarCard from "../Common/CarCard";

import porscheCars from "../../data/porscheCars.json";
import astonMartinCars from "../../data/astonMartinCars.json";
import lamborghiniCars from "../../data/lamborghiniCars.json";
import mercedesCars from "../../data/mercedesCars.json";
import rollsRoyceCars from "../../data/rollsRoyceCars.json";
import bmwCars from "../../data/bmwCars.json";

const Inventory = () => {
  const navigate = useNavigate();

  const brands = [
    "All",
    "Porsche",
    "Aston Martin",
    "Lamborghini",
    "Mercedes-Benz",
    "Rolls-Royce",
    "BMW",
  ];

  const allCars = {
    Porsche: porscheCars,
    "Aston Martin": astonMartinCars,
    Lamborghini: lamborghiniCars,
    "Mercedes-Benz": mercedesCars,
    "Rolls-Royce": rollsRoyceCars,
    BMW: bmwCars,
  };

  const [selectedBrand, setSelectedBrand] = useState("All");
  const [originalCars, setOriginalCars] = useState([]);
  const [sortedCars, setSortedCars] = useState([]);
  const [itemsPerPage, setItemsPerPage] = useState(12);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const cars =
      selectedBrand === "All"
        ? Object.values(allCars).flat()
        : allCars[selectedBrand] || [];

    setOriginalCars(cars); // Save original order
    setSortedCars(cars);   // Set initial unsorted list
    setCurrentPage(1);
    setSearchQuery("");
  }, [selectedBrand]);

  const handleSortChange = (e) => {
    const value = e.target.value;
    let sorted = [...originalCars]; // Always start from original (unsorted) list

    if (value === "high-low") {
      sorted.sort((a, b) => parseInt(b.price?.replace(/[^\d]/g, "")) - parseInt(a.price?.replace(/[^\d]/g, "")));
    } else if (value === "low-high") {
      sorted.sort((a, b) => parseInt(a.price?.replace(/[^\d]/g, "")) - parseInt(b.price?.replace(/[^\d]/g, "")));
    }

    setSortedCars(sorted);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const filteredCars = sortedCars.filter((car) =>
    car.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const startIdx = (currentPage - 1) * itemsPerPage;
  const endIdx = startIdx + itemsPerPage;
  const displayedCars = filteredCars.slice(startIdx, endIdx);

  return (
    <div className="bg-white min-h-screen font-sans">
      <Navbar />

      {/* Hero Image */}
      <div className="mt-16">
        <img
          src={`/assets/Hero-Inventory/${
            selectedBrand === "All"
              ? "default.jpg"
              : selectedBrand.toLowerCase().replace(/\s+/g, "-") + ".jpg"
          }`}
          alt="Hero"
          className="w-full h-[400px] object-cover"
        />
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row flex-wrap justify-between items-center gap-4 px-6 py-6">
        {/* Search + Compare */}
        <div className="flex gap-3 w-full sm:w-auto">
          <input
            type="text"
            placeholder="Search by name..."
            className="border px-6 py-3 text-base rounded-sm text-gray-700 w-64"
            value={searchQuery}
            onChange={handleSearchChange}
          />
          <button
  className="bg-black text-white px-4 py-3 rounded-sm text-sm tracking-widest hover:bg-gray-800"
  onClick={() => navigate("/compare-car")}
>
  Compare
</button>
        </div>

        {/* Sort Controls */}
        <div className="flex flex-wrap gap-4">
          <div className="flex flex-col text-xs font-semibold text-gray-600 uppercase tracking-wide">
            <label htmlFor="sort" className="mb-1">Order By</label>
            <select
              id="sort"
              className="border px-6 py-3 text-base rounded-sm text-gray-700 w-48"
              onChange={handleSortChange}
            >
              <option value="default">Default</option>
              <option value="high-low">Price: High - Low</option>
              <option value="low-high">Price: Low - High</option>
            </select>
          </div>

          <div className="flex flex-col text-xs font-semibold text-gray-600 uppercase tracking-wide">
            <label htmlFor="perPage" className="mb-1">Per Page</label>
            <select
              id="perPage"
              className="border px-6 py-3 text-base rounded-sm text-gray-700 w-48"
              onChange={(e) => setItemsPerPage(Number(e.target.value))}
              value={itemsPerPage}
            >
              <option value="6">6</option>
              <option value="12">12</option>
              <option value="24">24</option>
              <option value="36">36</option>
            </select>
          </div>
        </div>
      </div>

      {/* Brand Filters */}
      <div className="text-center px-4">
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() => setSelectedBrand(brand)}
              className={`px-4 py-2 text-sm font-medium border rounded-full transition-all duration-200 hover:bg-black hover:text-white ${
                selectedBrand === brand ? "bg-black text-white" : "bg-gray-100"
              }`}
            >
              {brand}
            </button>
          ))}
        </div>

        {/* Car Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4 md:px-10">
          {displayedCars
            .filter((car) => car.slug && car.brand)
            .map((car, idx) => (
              <CarCard
                key={idx}
                name={car.name}
                slug={car.slug}
                brand={car.brand}
                image={car.image}
                mainImage={car.mainImage}
                year={car.year}
                color={car.color}
                mileage={car.mileage}
                price={car.price}
              />
            ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Inventory;
