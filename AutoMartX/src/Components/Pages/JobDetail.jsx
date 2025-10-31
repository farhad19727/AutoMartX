import React from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../Nav/Nav";
import Footer from "../Footer/Footer";
import jobData from "../../data/jobData.json";

const JobDetails = () => {
  const { id } = useParams();
  const job = jobData.find((job) => job.id === id);

  if (!job) {
    return (
      <div className="bg-white min-h-screen text-black">
        <Navbar />
        <div className="max-w-4xl mx-auto py-24 px-6 text-center">
          <h2 className="text-4xl font-bold mb-4">Job Not Found</h2>
          <p className="text-gray-600 text-lg mb-6">
            The job you are looking for doesn't exist or has been removed.
          </p>
          <Link
            to="/career"
            className="bg-red-600 text-white px-6 py-3 rounded hover:bg-red-700"
          >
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

      <div className="max-w-5xl mx-auto py-20 px-6">
        <h1 className="text-5xl font-bold mb-6">{job.title}</h1>
        <p className="text-lg text-gray-600 mb-2"><strong>Location:</strong> {job.location}</p>
        <p className="text-lg text-gray-600 mb-2"><strong>Rate:</strong> {job.payRate}</p>
        <p className="text-lg text-gray-600 mb-2"><strong>Job Type:</strong> {job.jobType}</p>
        <p className="text-lg text-gray-600 mb-8"><strong>Hours:</strong> {job.time}</p>

        <img
          src={job.image}
          alt={job.title}
          className="w-full max-h-[500px] object-contain mb-10"
        />

        <p className="text-xl text-gray-800 leading-relaxed mb-10">{job.desc}</p>

        <div className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Facilities</h2>
          <ul className="list-disc list-inside text-lg text-gray-700">
            {job.facilities.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        <Link
          to={`/career/apply/${job.id}/form`}
          className="inline-block bg-red-600 text-white px-8 py-4 rounded hover:bg-red-700 text-lg font-semibold"
        >
          Apply for this Position
        </Link>
      </div>

      
    </div>
  );
};

export default JobDetails;
