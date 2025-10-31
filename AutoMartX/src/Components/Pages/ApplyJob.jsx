import React, { useState } from "react";
import Navbar from "../Nav/Nav";
import Footer from "../Footer/Footer";

const ApplyJob = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    resume: null,
    coverLetter: "",
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "resume") {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle submission logic
    alert("Application submitted successfully!");
  };

  return (
    <div className="bg-white text-black font-sans">
      <Navbar />

      <div className="h-16"></div>

      <div className="relative w-full h-[400px] bg-black">
        <img
          src="/assets/career-apply-hero.jpg"
          alt="Apply Now"
          className="w-full h-full object-cover opacity-40 absolute inset-0"
        />
        <div className="relative z-10 flex items-center justify-center h-full">
          <h1 className="text-4xl md:text-5xl font-bold text-white">Apply for a Position</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-semibold text-center mb-6">Submit Your Application</h2>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          encType="multipart/form-data"
        >
          <input
            type="text"
            name="name"
            placeholder="Full Name *"
            className="border p-3 rounded"
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address *"
            className="border p-3 rounded"
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number *"
            className="border p-3 rounded"
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="location"
            placeholder="Location / City"
            className="border p-3 rounded"
            onChange={handleChange}
          />

          <div className="md:col-span-2">
            <label className="block mb-2 font-medium">Upload Resume *</label>
            <input
              type="file"
              name="resume"
              accept=".pdf,.doc,.docx"
              className="border p-3 rounded w-full"
              onChange={handleChange}
              required
            />
          </div>

          <div className="md:col-span-2">
            <textarea
              name="coverLetter"
              placeholder="Cover Letter (Optional)"
              rows="6"
              className="border p-3 rounded w-full"
              onChange={handleChange}
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-red-600 text-white py-3 rounded md:col-span-2 hover:bg-red-700 transition"
          >
            Submit Application
          </button>
        </form>
      </div>

    </div>
  );
};

export default ApplyJob;
