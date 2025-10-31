import {
  FaYoutube,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#1e1e1e] text-white">
      {/* Mailing List */}
      <div className="px-6 py-12 text-center border-b border-gray-700">
        <h2 className="uppercase tracking-widest text-lg mb-4">
          Sign up to our mailing list
        </h2>
        <p className="text-sm mb-6">
          Be the first to find out about latest stock, exclusive previews, event invitations and special offers.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-xl mx-auto">
          <input
            type="email"
            placeholder="Your email address..."
            className="w-full sm:w-2/3 px-6 py-3 rounded-sm text-black outline-none"
          />
          <button className="bg-white text-black px-8 py-3 uppercase font-medium tracking-widest hover:bg-gray-200 transition">
            Subscribe
          </button>
        </div>
      </div>

      {/* Main Footer Info */}
      <div className="text-center py-12 bg-black">
        {/* Brand Name instead of Logo Image */}
        <div className="text-3xl font-serif tracking-wider mb-6">
          <span className="text-white">Auto</span><span className="text-yellow-400">MartX</span>
        </div>

        <p className="uppercase tracking-widest text-sm mb-6">
          AutoMartX, 123 Car Avenue, Sydney, NSW 2000
        </p>

        {/* Social Icons */}
        <div className="flex justify-center items-center gap-6 mb-6 text-xl">
          <a href="#" className="hover:text-gray-400"><FaYoutube /></a>
          <a href="#" className="hover:text-gray-400"><FaFacebookF /></a>
          <a href="#" className="hover:text-gray-400"><FaTwitter /></a>
          <a href="#" className="hover:text-gray-400"><FaInstagram /></a>
          <a href="#" className="hover:text-gray-400"><FaLinkedinIn /></a>
        </div>

        <p className="text-lg tracking-widest font-light mb-8">
          01737 428 498
        </p>

        {/* Disclaimer */}
        <div className="text-xs text-gray-400 px-4 sm:px-16 max-w-5xl mx-auto leading-relaxed">
          AutoMartX is authorised and regulated by the Financial Conduct Authority (FCA). We are a credit broker, not a lender, and we do not charge a fee for our credit broking services.
          <br /><br />
          We introduce you to a limited number of lenders and their finance products which may have different interest rates and charges. The amount of commission we receive does not affect the amount you pay. The amount of commission will be made available upon request.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
