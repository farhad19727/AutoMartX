import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

const Nav = () => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [aboutDropdown, setAboutDropdown] = useState(false);
  const [isHoveringLink, setIsHoveringLink] = useState(false);
  const [isCursorVisible, setIsCursorVisible] = useState(false);
  const cursorRef = useRef(null);

  const cursorPos = useRef({ x: -100, y: -100 });
  const cursorSpeed = 0.15;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorPos.current.x = e.clientX;
      cursorPos.current.y = e.clientY;
      setIsCursorVisible(true);
    };

    document.addEventListener("mousemove", moveCursor);
    return () => document.removeEventListener("mousemove", moveCursor);
  }, []);

  useEffect(() => {
    let frameId;
    const animate = () => {
      if (cursorRef.current) {
        const ring = cursorRef.current;
        const currentX = parseFloat(ring.style.left) || 0;
        const currentY = parseFloat(ring.style.top) || 0;

        const dx = cursorPos.current.x - currentX;
        const dy = cursorPos.current.y - currentY;

        const newX = currentX + dx * cursorSpeed;
        const newY = currentY + dy * cursorSpeed;

        ring.style.left = `${newX}px`;
        ring.style.top = `${newY}px`;
      }
      frameId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(frameId);
  }, []);

  const isHomePage = location.pathname === "/";
  const navBgClass = isHomePage ? (isScrolled ? "bg-black" : "bg-transparent") : "bg-black";

  const handleMouseEnter = () => setIsHoveringLink(true);
  const handleMouseLeave = () => setIsHoveringLink(false);

  return (
    <>
      {isCursorVisible && (
        <div className="custom-cursor fixed z-[9999] pointer-events-none">
          <div
            ref={cursorRef}
            id="cursor-ring"
            className={`rounded-full border border-yellow-400 opacity-60 transition-all duration-300 ease-in-out ${isHoveringLink ? 'w-7 h-7' : 'w-3.5 h-3.5'}`}
          ></div>
        </div>
      )}

      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${navBgClass}`}>
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between text-white">
          {/* Left Nav Links */}
          <div className="flex flex-nowrap gap-x-14 text-base md:text-lg uppercase font-medium tracking-wide">
            <Link to="/" className="group relative transition duration-300 ease-in-out" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
              Home
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link to="/inventory" className="group relative transition duration-300 ease-in-out" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
              Current Stock
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link to="/sell" className="group relative transition duration-300 ease-in-out" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
              Sell Your Car
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
            </Link>
          </div>

          {/* Brand Name */}
          <div className="text-3xl font-serif tracking-wider">
            <span className="text-white">Auto</span><span className="text-yellow-400">MartX</span>
          </div>

          {/* Right Nav Links */}
          <div className="flex items-center gap-x-8 text-base md:text-lg uppercase font-medium tracking-wide">
            <Link to="/career" className="group relative transition duration-300 ease-in-out" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
              Career
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
            </Link>

            <div className="relative group">
              <button
                className="group relative transition duration-300 ease-in-out"
                onMouseEnter={() => { setAboutDropdown(true); handleMouseEnter(); }}
                onMouseLeave={() => { handleMouseLeave(); }}
              >
                ABOUT US <span className="ml-1">▾</span>
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
              </button>
              <div
                className={`absolute bg-white text-black mt-4 p-6 shadow-xl left-0 w-80 z-50 text-lg font-light tracking-wide leading-relaxed transition-opacity duration-300 ease-in-out ${aboutDropdown ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
                onMouseEnter={() => setAboutDropdown(true)}
                onMouseLeave={() => setAboutDropdown(false)}
              >
                <ul className="space-y-4 text-xl">
                  
                  <li><Link to="/why-us" className="hover:text-yellow-400 transition duration-300 ease-in-out">Why Choose AutoMartX</Link></li>
                  <li><Link to="/news" className="hover:text-yellow-400 transition duration-300 ease-in-out">News and Events</Link></li>
                  <li><Link to="/finance" className="hover:text-yellow-400 transition duration-300 ease-in-out">ELEV8 Finance</Link></li>
                </ul>
              </div>
            </div>

            <Link to="/contact" className="group relative transition duration-300 ease-in-out" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
              Contact Us
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
            </Link>

            {/* Sign In Icon aligned to the right edge */}
            <Link
              to="/signin"
              className="text-yellow-400 text-2xl hover:text-white transition duration-300 ease-in-out ml-6 pr-1"
              title="Sign In"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <FaUserCircle />
            </Link>
          </div>
        </div>
      </nav>

      <style>{`
        .custom-cursor {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          pointer-events: none;
          z-index: 9999;
        }
        #cursor-ring {
          position: absolute;
          top: 0;
          left: 0;
          transform: translate(-50%, -50%);
          background-color: transparent;
          pointer-events: none;
        }
      `}</style>
    </>
  );
};

export default Nav;
