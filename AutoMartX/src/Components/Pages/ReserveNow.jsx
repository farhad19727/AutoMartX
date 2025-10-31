import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const ReserveNow = () => {
  const { brand, slug } = useParams();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    preferredCar: "",
    preferredDate: "",
    preferredTime: "",
    location: "",
    message: "",
  });

  useEffect(() => {
    const formattedCar = `${brand?.toUpperCase()} - ${slug?.replace(/-/g, " ")}`;
    setFormData((prev) => ({ ...prev, preferredCar: formattedCar }));
  }, [brand, slug]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Reservation Submitted:", formData);
    alert("Your reservation request has been submitted.");
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      preferredCar: "",
      preferredDate: "",
      preferredTime: "",
      location: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 pt-28 px-4 md:px-16 pb-16 font-sans">
      <h1 className="text-4xl md:text-6xl font-bold text-center mb-12 text-gray-900">
        Reserve Now
      </h1>

      <form
        onSubmit={handleSubmit}
        className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow"
      >
        {/* Full Name */}
        <Input label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} required />

        {/* Email */}
        <Input label="Email" name="email" type="email" value={formData.email} onChange={handleChange} required />

        {/* Phone */}
        <Input label="Phone Number" name="phone" type="tel" value={formData.phone} onChange={handleChange} required />

        {/* Preferred Car */}
        <Input
          label="Preferred Car"
          name="preferredCar"
          value={formData.preferredCar}
          onChange={handleChange}
          readOnly
        />

        {/* Preferred Date */}
        <Input
          label="Preferred Date"
          name="preferredDate"
          type="date"
          value={formData.preferredDate}
          onChange={handleChange}
          required
        />

        {/* Preferred Time */}
        <Input
          label="Preferred Time"
          name="preferredTime"
          type="time"
          value={formData.preferredTime}
          onChange={handleChange}
          required
        />

        {/* Location */}
        <Input
          label="Preferred Location"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="e.g. Sydney Showroom"
          required
        />

        {/* Message */}
        <div className="mb-6">
          <label className="block mb-2 font-semibold text-gray-700">Message</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="4"
            className="w-full border border-gray-300 p-3 rounded-md"
            placeholder="Any additional notes or requests..."
          ></textarea>
        </div>

        {/* Submit Button */}
        <div className="text-center">
          <button
            type="submit"
            className="bg-black text-white px-8 py-3 text-lg font-semibold rounded hover:bg-gray-800 transition"
          >
            Submit Reservation
          </button>
        </div>
      </form>
    </div>
  );
};

const Input = ({ label, name, value, onChange, type = "text", readOnly = false, placeholder = "", required }) => (
  <div className="mb-6">
    <label className="block mb-2 font-semibold text-gray-700">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      readOnly={readOnly}
      required={required}
      placeholder={placeholder}
      className="w-full border border-gray-300 p-3 rounded-md"
    />
  </div>
);

export default ReserveNow;
