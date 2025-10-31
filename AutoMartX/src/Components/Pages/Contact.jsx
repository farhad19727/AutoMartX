import React, { useState } from "react";
import Navbar from "../Nav/Nav"; // adjust path as needed

export default function Contact() {
  const [activeTab, setActiveTab] = useState("support");
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: send data to your server...

    // Show confirmation overlay
    setShowConfirm(true);
  };

  const closeConfirm = () => {
    setShowConfirm(false);
  };

  return (
    <div className="relative bg-white font-sans min-h-screen">
      {/* Navbar */}
      <Navbar className="fixed top-0 left-0 w-full z-50" />

      {/* Confirmation Overlay */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-sm text-center shadow-lg">
            <h2 className="text-2xl font-bold mb-4">Thank you!</h2>
            <p className="mb-6">Your message has been sent successfully.</p>
            <button
              onClick={closeConfirm}
              className="px-6 py-2 bg-green-900 text-white rounded hover:bg-green-800"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="pt-20 relative">
        <img
          src="/assets/com img hero.jpg"
          alt="Hero"
          className="w-full h-[450px] object-cover"
        />
        <h1 className="absolute inset-0 flex items-center justify-center text-white text-4xl font-bold">
          Contact us
        </h1>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-6 pt-12">
        <div role="tablist" className="tabs tabs-bordered">
          <button
            onClick={() => setActiveTab("support")}
            className={`tab text-green-800 font-semibold ${
              activeTab === "support" ? "tab-active" : ""
            }`}
          >
            Customer Support and Feedback
          </button>
          <button
            onClick={() => setActiveTab("roadside")}
            className={`tab ${
              activeTab === "roadside" ? "tab-active" : ""
            }`}
          >
            Roadside Assistance
          </button>
        </div>
      </div>

      {/* Support Tab Content */}
      {activeTab === "support" && (
        <>
          <section className="max-w-7xl mx-auto px-6 pt-10 pb-16 grid md:grid-cols-2 gap-8">
            {/* Info */}
            <div className="text-base leading-relaxed">
              <p className="font-semibold text-lg">AutoMartX Client Support</p>
              <p>Banbury Road<br />Chittagong<br />Bangladesh</p>
              <p className="mt-4">
                Sat-Wed: 08:00 - 17:00<br />
                Thu: 08:00 - 14:30<br />
                Phone: +880 1711 000 000
              </p>
              <p className="mt-4 font-semibold">Headquarters</p>
              <p>Sylhet HQ<br />Switchboard: +880 1755 222 333</p>
              <a href="#" className="text-green-800 underline mt-4 inline-block">
                Get in touch ↓
              </a>
            </div>
            {/* Image */}
            <div>
              <img
                src="/assets/com_image 2.jpg"
                alt="Side Car"
                className="w-full h-80 object-cover rounded-lg shadow"
              />
            </div>
          </section>

          {/* Contact Form */}
          <section className="max-w-4xl mx-auto px-6 pb-20">
            <h2 className="text-2xl font-bold mb-2">Contact Us</h2>
            <p className="text-sm mb-6">
              Please fill out your details and we will be in touch shortly.
            </p>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-medium mb-1">Subject</label>
                <select className="select select-bordered w-full" required>
                  <option value="" disabled>
                    Please select
                  </option>
                  <option>Product Inquiry</option>
                  <option>Support</option>
                  <option>Corporate</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Title</label>
                <div className="flex gap-4 mt-1">
                  {["Mr.", "Mrs.", "Ms.", "Mx."].map((t) => (
                    <label key={t} className="flex items-center gap-2">
                      <input type="radio" name="title" className="radio" required />
                      {t}
                    </label>
                  ))}
                </div>
              </div>
              <input
                type="text"
                placeholder="Full name"
                className="input input-bordered w-full"
                required
              />
              <input
                type="email"
                placeholder="Email"
                className="input input-bordered w-full"
                required
              />
              <input
                type="tel"
                placeholder="Phone (e.g. +880)"
                className="input input-bordered w-full"
              />
              <textarea
                className="textarea textarea-bordered w-full"
                rows="4"
                placeholder="Message - Please describe your enquiry"
                required
              ></textarea>
              <p className="text-xs text-gray-500">
                By clicking "Submit" you are agreeing to our{" "}
                <a href="#" className="underline">
                  Privacy Policy
                </a>
                .
              </p>
              <button
                type="submit"
                className="w-full py-3 bg-green-900 text-white font-semibold rounded hover:bg-green-800"
              >
                Submit
              </button>
            </form>
          </section>
        </>
      )}

      {/* Roadside Tab Content */}
      {activeTab === "roadside" && (
        <section className="max-w-7xl mx-auto px-6 pt-10 pb-20 grid md:grid-cols-2 gap-12">
          <div className="text-base leading-relaxed">
            <h2 className="text-lg font-semibold mb-4">
              US ROADSIDE ASSISTANCE
            </h2>
            <p>
              Tel: 1-888-59ASTON<br />
              Tel: 1-888-592-7866
            </p>
            <h2 className="text-lg font-semibold mt-6 mb-2">
              AUSTRALIAN ROADSIDE ASSISTANCE
            </h2>
            <p>Tel: 1800 883 513</p>
            <h2 className="text-lg font-semibold mt-6 mb-2">
              EUROPEAN EMERGENCY SERVICE
            </h2>
            <p>
              Tel: 00800 28 86 28 86<br />
              Tel: + (0) 44 208 603 9875
            </p>
            <p className="mt-6 text-sm text-gray-600">
              When your call connects please enter the 2 digit number adjacent
              to your home country listed below.
            </p>
          </div>
          <div>
            <img
              src="/assets/roadside img.jpg"
              alt="Roadside Assistance"
              className="w-full h-auto rounded-lg shadow-lg object-cover"
            />
          </div>
        </section>
      )}

      </div>
  );
}
