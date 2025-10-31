import React, { useRef } from "react";
import Navbar from "../Nav/Nav";
import Footer from "../Footer/Footer";
import { useNavigate } from "react-router-dom";

// Finance team JSON data
const financeTeam = [
  {
    name: "Mike McCann",
    role: "General Manager",
    image: "/assets/Elev8Finance/Anothony.jpg",
  },
  {
    name: "Sarah Lovitt",
    role: "Business Manager",
    image: "/assets/Elev8Finance/Ban lacey.jpg",
  },
  {
    name: "Harry Watson",
    role: "Sales Support",
    image: "/assets/Elev8Finance/Kristian.jpeg",
  },
];

const Elev8Finance = () => {
  const formRef = useRef(null);
  const navigate = useNavigate();

  const scrollToForm = () => {
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-white text-black font-sans">
      <Navbar />

      {/* Hero Section */}
      <div
        className="relative bg-cover bg-center h-[700px]"
        style={{ backgroundImage: "url('/assets/Elev8Finance/hero.jpg')" }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-60 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-white text-3xl md:text-4xl font-semibold mb-4 tracking-widest">
            ELEV8 FINANCE
          </h1>
          <div className="w-16 h-1 bg-white mb-6"></div>
          <p className="text-white max-w-3xl text-sm md:text-base leading-relaxed">
            We are proud to be closely associated with Elev8 Finance, a sister company to AutoMartX.
          </p>
          <p className="text-white max-w-3xl text-sm md:text-base mt-2 leading-relaxed">
            Elev8 partners with luxury car dealerships across the UK to offer bespoke finance solutions. Fill out the form
            below to receive a tailored finance quote from our trusted team.
          </p>
        </div>
      </div>

      {/* Form Section */}
      <div ref={formRef} className="relative z-10 -mt-40 px-4 mb-20">
        <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-lg p-10">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-widest text-center mb-2">
            REQUEST A FINANCE QUOTE
          </h2>
          <div className="w-20 h-1 bg-black mx-auto mb-6"></div>
          <p className="text-gray-700 text-center mb-4">
            Please fill in your information below and our finance specialists will contact you.
          </p>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <div>
              <label className="block text-sm font-medium mb-1">First Name *</label>
              <input type="text" className="border p-3 rounded w-full" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Last Name *</label>
              <input type="text" className="border p-3 rounded w-full" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email Address *</label>
              <input type="email" className="border p-3 rounded w-full" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Phone Number *</label>
              <input type="tel" className="border p-3 rounded w-full" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Deposit Amount (£) *</label>
              <input type="number" className="border p-3 rounded w-full" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Finance Term *</label>
              <select className="border p-3 rounded w-full" required>
                <option value="">Select Term</option>
                <option>1 Year</option>
                <option>2 Years</option>
                <option>3 Years</option>
                <option>4 Years</option>
                <option>5 Years</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Annual Mileage *</label>
              <input type="number" className="border p-3 rounded w-full" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Desired Monthly Payment (£)</label>
              <input type="number" className="border p-3 rounded w-full" />
            </div>
            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-medium mb-1">Message / Vehicle Details</label>
              <textarea className="border p-3 rounded w-full" rows="4" />
            </div>

            <div className="col-span-1 md:col-span-2 text-sm">
              <p className="mb-2">
                Join the AutoMartX mailing list. Would you like to hear about the latest stock and exclusive offers?
              </p>
              <div className="flex gap-6">
                <label className="flex items-center gap-2">
                  <input type="radio" name="mailing" value="yes" /> Yes
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="mailing" value="no" /> No
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="bg-black text-white py-3 rounded col-span-1 md:col-span-2 hover:bg-gray-800 transition"
            >
              Submit Finance Request
            </button>
          </form>
        </div>
      </div>

      {/* Meet the Team Section */}
      <section className="bg-gray-100 py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-widest mb-10">OUR FINANCE EXPERTS</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
            {financeTeam.map((member, index) => (
              <div key={index}>
                <img src={member.image} alt={member.name} className="w-full h-auto rounded" />
                <p className="font-semibold mt-4">{member.name}</p>
                <p className="text-sm text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hire Purchase Section */}
      <section className="bg-gray-100 py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-widest mb-4">HIRE PURCHASE (HP)</h2>
            <h3 className="text-lg font-semibold mb-2">Overview</h3>
            <p className="text-gray-700 mb-6 text-base leading-relaxed">
              The most simple and straightforward agreement is ‘hire purchase’ where after paying the initial deposit you
              make fixed monthly payments evenly spread throughout the agreed term to cover the full amount borrowed
              plus any interest and fees. Once all of the payments have been paid the car is yours.
            </p>
            <button
              onClick={scrollToForm}
              className="bg-black text-white px-6 py-2 uppercase tracking-widest text-sm hover:bg-gray-800"
            >
              Apply For Finance
            </button>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-lg font-semibold mb-4">Benefits</h3>
            <ul className="text-gray-700 text-base leading-relaxed space-y-3">
              <li>✔️ More flexibility with deposits. Interest-only deals are sometimes available with large deposits</li>
              <li>✔️ You can choose the length of the agreement from a 1 year agreement up to a 5 year agreement</li>
              <li>✔️ No large balloon payment to pay off at the end of the agreement like there is with Lease Purchase and PCP</li>
            </ul>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Elev8Finance;
