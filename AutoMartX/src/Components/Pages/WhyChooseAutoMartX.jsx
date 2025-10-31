import React from "react";

const reasons = [
  {
    title: "Unmatched Vehicle Quality",
    description:
      "At AutoMartX, every vehicle is hand-picked, rigorously inspected, and certified for excellence. We specialize in premium and luxury cars that meet the highest performance and aesthetic standards.",
    icon: "🚗",
  },
  {
    title: "Transparent Pricing",
    description:
      "We believe in clear, upfront pricing with no hidden costs. Our team provides full breakdowns of every purchase so you can buy with total confidence.",
    icon: "💰",
  },
  {
    title: "Tailored Finance Solutions",
    description:
      "Through our partnership with ELEV8 Finance, we offer custom financing options that suit your lifestyle and budget, whether you’re a first-time buyer or a seasoned investor.",
    icon: "📄",
  },
  {
    title: "Exceptional Customer Service",
    description:
      "From first inquiry to final handover, our team is here for you. We prioritize building long-term relationships through honest advice and after-sales support.",
    icon: "🤝",
  },
  {
    title: "Nationwide Delivery",
    description:
      "Wherever you are in the UK, we’ll deliver your dream car right to your door. Our logistics network ensures fast and safe transport every time.",
    icon: "🚚",
  },
  {
    title: "Trusted by Thousands",
    description:
      "We’re proud to be one of the UK’s most trusted luxury car dealerships, with countless 5-star reviews and repeat clients who recommend us again and again.",
    icon: "🌟",
  },
];

const mediaQuotes = [
  {
    quote: "One of the most respected high end UK car dealers.",
    source: "Autocar",
    bg: "bg-gray-300 text-black",
  },
  {
    quote: "Romans have a reputation for stocking sensational metal.",
    source: "The Telegraph",
    bg: "bg-gray-700 text-white",
  },
  {
    quote: "Long established high end car dealer.",
    source: "EVO",
    bg: "bg-black text-white",
  },
  {
    quote: "Among the finest independent luxury car dealerships in Europe.",
    source: "Top Gear Magazine",
    bg: "bg-gray-800 text-white",
  },
  {
    quote: "They redefine the experience of buying a luxury vehicle.",
    source: "Carbuyer UK",
    bg: "bg-slate-900 text-white",
  },
  {
    quote: "A showroom that rivals those of the manufacturers themselves.",
    source: "GQ",
    bg: "bg-gray-600 text-white",
  },
];

const WhyChooseAutoMartX = () => {
  return (
    <main className="bg-white text-black min-h-screen py-24 px-6 md:px-16 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Main Heading */}
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-16 tracking-wide">
          Why Choose <span className="text-yellow-500">AutoMartX</span>?
        </h1>

        {/* Reasons Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 mb-28">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-lg p-6 shadow-md hover:shadow-xl transition duration-300"
            >
              <div className="text-4xl mb-4">{reason.icon}</div>
              <h2 className="text-xl font-semibold mb-3 text-gray-900 tracking-wide">
                {reason.title}
              </h2>
              <p className="text-gray-600 leading-relaxed text-base">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        {/* Media Section */}
        <section
          className="relative bg-cover bg-center text-white py-24 px-4"
          style={{ backgroundImage: "url('/assets/porsche/911 Turbo S/over-image.avif')" }}
        >
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black opacity-50"></div>

          <div className="relative z-10 max-w-7xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-widest uppercase mb-2">
              What the Media Say
            </h2>
            <div className="w-20 h-1 bg-white mx-auto"></div>
          </div>

          <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
            {mediaQuotes.map((item, i) => (
              <div
                key={i}
                className={`rounded-xl p-8 shadow-xl ${item.bg} relative transition-transform transform hover:scale-105`}
              >
                <div className="text-4xl mb-4">“”</div>
                <p className="text-base md:text-lg leading-relaxed mb-6">{item.quote}</p>
                <div className="font-semibold uppercase tracking-wide">{item.source}</div>
                <div className="mt-4 border-t border-white/50 w-full"></div>
              </div>
            ))}
          </div>
        </section>
        <section className="bg-white py-20 px-4">
  <div className="max-w-7xl mx-auto text-center mb-16">
    <h2 className="text-3xl md:text-4xl font-semibold tracking-widest uppercase mb-2">
      Recognition & Awards
    </h2>
    <div className="w-20 h-1 bg-black mx-auto"></div>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 max-w-6xl mx-auto text-center">
    {[
      {
        img: "/assets/WhyAutoMartX/1000 Companies.jpeg",
        caption: "London Stock Exchange - 1000 Companies to Inspire Britain",
      },
      {
        img: "/assets/WhyAutoMartX/2019motortrader.jpg",
        caption: "2019 UK Independent Dealer of the Year - Premium Cars",
      },
      {
        img: "/assets/WhyAutoMartX/ft1000.jpg",
        caption:
          "Financial Times - In Top 1000 Europe's Fastest Growing Companies",
      },
      {
        img: "/assets/WhyAutoMartX/Most Influential.png",
        caption: "Most Influential Dealer on Social Media",
      },
      {
        img: "/assets/WhyAutoMartX/usedcar2023.png",
        caption: "Specialist Used Car Dealer of The Year 2023",
      },
      {
        img: "/assets/WhyAutoMartX/2020motortrader.png",
        caption: "Digital Initiative Of The Year",
      },
    ].map((award, idx) => (
      <div key={idx} className="flex flex-col items-center">
        <img
          src={award.img}
          alt={award.caption}
          className="h-40 object-contain mb-4"
        />
        <p className="text-sm text-gray-700">{award.caption}</p>
      </div>
    ))}
  </div>
</section>

      </div>
    </main>
  );
};

export default WhyChooseAutoMartX;
