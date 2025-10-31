import React from "react";
import { Link } from "react-router-dom";

const CarCard = ({
  name,
  slug,
  brand,
  image,
  mainImage,
  year,
  price,
  color,
  mileage
}) => {
  if (!slug || !brand) return null;

  const formattedPrice =
    price === "POA" || price === "Under offer" || price === "Sold"
      ? price
      : `£${price}`;

  const brandSlug = brand.toLowerCase().replace(/\s+/g, "");

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 flex flex-col justify-between">
      <div className="p-4">
        {/* Car Name */}
        <h2 className="text-lg font-bold text-center mb-2">{name}</h2>

        {/* Car Image */}
        <div className="w-full aspect-[4/3] bg-gray-100 rounded-md overflow-hidden flex items-center justify-center">
          <img
            src={image || mainImage}
            alt={name}
            className="max-h-full max-w-full object-contain"
          />
        </div>

        {/* Details */}
        <div className="mt-4 space-y-1 text-sm text-gray-700">
          <div className="flex justify-between">
            <span className="font-semibold">Year:</span>
            <span>{year}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Colour:</span>
            <span>{color}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Mileage:</span>
            <span>{mileage}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Price:</span>
            <span className="text-blue-600 font-semibold">
              {formattedPrice}
            </span>
          </div>
        </div>
      </div>

      {/* View Vehicle Button */}
      <div className="p-4 border-t text-center">
        <Link to={`/car/${brandSlug}/${slug}`}>
          <button className="w-full bg-black text-white py-2 text-sm font-semibold rounded hover:bg-gray-800 transition">
            View Vehicle
          </button>
        </Link>
      </div>
    </div>
  );
};

export default CarCard;
