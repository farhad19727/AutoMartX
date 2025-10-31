import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../Nav/Nav";
import Footer from "../Footer/Footer";
import jobData from "../../data/jobData.json";

const ApplyForm = () => {
  const { id } = useParams();
  const job = jobData.find((job) => job.id === id);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    resume: null,
    message: "",
  });

  const [showThankYou, setShowThankYou] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowThankYou(true);

    // Reset form after brief delay
    setTimeout(() => {
      setFormData({
        name: "",
        email: "",
        phone: "",
        resume: null,
        message: "",
      });
    }, 100);
  };

  if (!job) {
    return (
      <div className="min-h-screen text-black bg-white">
        <Navbar />
        <div className="max-w-4xl mx-auto py-24 px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Job Not Found</h2>
          <p className="text-gray-600 mb-6">Please return to the careers page.</p>
          <Link to="/career" className="bg-red-600 text-white px-6 py-3 rounded hover:bg-red-700">
            Back to Careers
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-white text-black font-sans">
      <Navbar />
      <div className="h-16"></div>

      <div className="max-w-3xl mx-auto py-20 px-6">
        <h1 className="text-4xl font-bold mb-4">Apply for: {job.title}</h1>
        <p className="text-gray-600 mb-8">{job.location} • {job.jobType} • {job.payRate}</p>

        <form onSubmit={handleSubmit} className="space-y-6 text-base">
          <div>
            <label className="block text-lg font-medium mb-2">Full Name</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full border px-4 py-3 rounded"
            />
          </div>

          <div>
            <label className="block text-lg font-medium mb-2">Email</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full border px-4 py-3 rounded"
            />
          </div>

          <div>
            <label className="block text-lg font-medium mb-2">Phone</label>
            <input
              type="tel"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              className="w-full border px-4 py-3 rounded"
            />
          </div>

          {/* Resume Upload with custom UI */}
          <div>
            <label className="block text-lg font-medium mb-2">Resume (PDF/DOC)</label>
            <div className="relative border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-red-500 transition">
              <input
                type="file"
                name="resume"
                accept=".pdf,.doc,.docx"
                required
                onChange={handleChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              {formData.resume ? (
                <p className="text-green-600 font-medium">{formData.resume.name}</p>
              ) : (
                <p className="text-gray-500">Click or drag a file here to upload your resume</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-lg font-medium mb-2">Cover Message (Optional)</label>
            <textarea
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              className="w-full border px-4 py-3 rounded"
            />
          </div>

          <button
            type="submit"
            className="bg-red-600 text-white font-semibold px-6 py-3 rounded hover:bg-red-700"
          >
            Submit Application
          </button>
        </form>

        {/* Inline success message */}
        {showThankYou && (
          <div className="mt-8 p-4 bg-green-100 text-green-800 border border-green-300 rounded-md text-center font-medium">
            ✅ Your application for <strong>{job.title}</strong> has been successfully submitted.
          </div>
        )}
      </div>

     
    </div>
  );
};

export default ApplyForm;
