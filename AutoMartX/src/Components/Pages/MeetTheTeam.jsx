import React from "react";
import Navbar from "../Nav/Nav";
import Footer from "../Footer/Footer";
import teamData from "../../data/teamData.json";

const MeetTheTeam = () => {
  const { leadership, teams } = teamData;

  return (
    <div className="bg-white text-black font-sans">
      <Navbar />
      <div className="h-16"></div>

      <div className="text-center py-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Meet The Team</h1>
        <p className="text-gray-600 text-lg md:text-xl">
          Our team brings expertise, passion, and excellence.
        </p>
      </div>

      {/* Leadership Section */}
      {leadership.map((leader, index) => (
        <section
          key={index}
          className={`max-w-[1600px] mx-auto px-6 md:px-12 py-12 ${index % 2 !== 0 ? "bg-gray-50" : ""}`}
        >
          <div
            className={`flex flex-col ${
              index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            } items-center gap-12`}
          >
            <img
              src={leader.image}
              alt={leader.name}
              className="w-full md:w-1/2 rounded shadow-md object-cover h-[400px]"
            />
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-semibold mb-2">{leader.name}</h2>
              <h4 className="text-xl text-gray-600 mb-4">{leader.role}</h4>
              <p className="text-lg leading-relaxed whitespace-pre-line">{leader.bio}</p>
            </div>
          </div>
        </section>
      ))}

      {/* Other Teams */}
      {teams.map((section, index) => (
        <section
          key={index}
          className="max-w-[1600px] mx-auto px-6 md:px-12 py-12"
        >
          <h2 className="text-3xl md:text-4xl font-semibold mb-6 border-b pb-2 text-center">
            {section.title}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {section.members.map((member, idx) => (
              <div key={idx} className="text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-80 object-cover rounded shadow"
                />
                <h3 className="text-xl md:text-2xl font-bold mt-4">{member.name}</h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </section>
      ))}

      
    </div>
  );
};

export default MeetTheTeam;
