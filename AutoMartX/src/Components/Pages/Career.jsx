import React, { useState, useEffect } from "react";
import Navbar from "../Nav/Nav";
import Footer from "../Footer/Footer";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import jobData from "../../data/jobData.json";
import teamReviews from "../../data/teamReviews.json";

const Career = () => {
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [filteredJobs, setFilteredJobs] = useState(jobData);

  useEffect(() => {
    const lowerKeyword = keyword.toLowerCase();
    const lowerLocation = location.toLowerCase();

    const filtered = jobData.filter(
      (job) =>
        job.title.toLowerCase().includes(lowerKeyword) &&
        job.location.toLowerCase().includes(lowerLocation)
    );

    setFilteredJobs(filtered);
  }, [keyword, location]);

  return (
    <div className="bg-white text-black font-sans">
      <Navbar />
      <div className="h-16"></div>

      {/* Hero Section */}
      <div className="relative w-full h-[500px] bg-gray-800 text-white">
        <img
          src="/assets/Career/Hero.webp"
          alt="Careers"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between h-full px-6">
          <div className="w-full md:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              AutoMartX is for careers
            </h1>
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                placeholder="Enter keywords"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="w-full md:w-1/2 px-4 py-3 rounded text-black"
              />
              <input
                type="text"
                placeholder="Enter location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full md:w-1/2 px-4 py-3 rounded text-black"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Job Slider Section */}
      <section className="bg-white py-20 px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Open Positions</h2>
        {filteredJobs.length > 0 ? (
          <Swiper
            slidesPerView={1}
            spaceBetween={30}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            modules={[Pagination]}
            className="w-full max-w-[1600px] px-4"
          >
            {filteredJobs.map((job) => (
              <SwiperSlide key={job.id}>
                <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
                  <img
                    src={job.image}
                    alt={job.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-4 flex-1">
                    <h3 className="text-xl font-semibold mb-1">{job.title}</h3>
                    <p className="text-gray-500 text-lg mb-1">{job.location}</p>
                    <p className="text-gray-600 text-lg mb-3">{job.desc}</p>
                    <Link
                      to={`/career/apply/${job.id}`}
                      className="text-red-600 font-medium hover:underline text-base"
                    >
                      Learn more & Apply
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <p className="text-center text-gray-500 text-lg">No jobs found.</p>
        )}
      </section>

      {/* Inclusion Section */}
      <section className="bg-white py-20 px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-3 gap-4">
            {[...Array(9).keys()].map((i) => {
              const ext = i === 2 ? "webp" : "jpg";
              return (
                <img
                  key={i}
                  src={`/assets/Career/Our Team/${i + 1}.${ext}`}
                  alt={`Team ${i + 1}`}
                  className="rounded w-full h-auto"
                />
              );
            })}
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-4">Careers for everyone</h2>
            <p className="mb-4 text-gray-700 text-2xl leading-relaxed">
              We’re building a workplace that reflects the diverse communities we serve and empowers our team members to embrace what makes them different – and it all starts with our recruitment process.
            </p>
            <p className="mb-4 text-gray-700 text-2xl leading-relaxed">
              As an equal opportunity employer, we encourage applications from people of all ages, nationalities, abilities, cultures, sexual orientations and gender identities including Aboriginal and Torres Strait Islander peoples, and people living with disability.
            </p>
            <p className="text-gray-700 text-2xl leading-relaxed">
              We can adapt and adjust our processes to support accessibility needs, so that everyone can perform at their best. And we’re working hard to make sure that we always think inclusion first.
            </p>
          </div>
        </div>
      </section>

      {/* Team Reviews Grid Section */}
      <section className="bg-gray-100 py-20 px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Team Reviews</h2>
        <div className="max-w-[1920px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-h-[800px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200 p-4">
          {teamReviews.map((review, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="font-semibold text-lg">{review.name}</p>
                  <p className="text-sm text-gray-500">{review.date}</p>
                </div>
                <div className="text-green-500">
                  {"★★★★★".slice(0, Math.floor(Math.random() * 2) + 4)}
                </div>
              </div>
              <h3 className="font-bold text-base mb-2">{review.title}</h3>
              <p className="text-base text-gray-700 leading-relaxed">{review.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-[#2f3940] py-20 px-6 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Never miss an opportunity</h2>
        <p className="text-xl mb-6">
          Join our Talent Community for tailored job alerts and the latest AutoMartX updates.
        </p>
        <button className="bg-red-600 text-white font-semibold px-8 py-3 rounded-full hover:bg-red-700 transition">
          Sign up
        </button>
      </section>

      
    </div>
  );
};

export default Career;
