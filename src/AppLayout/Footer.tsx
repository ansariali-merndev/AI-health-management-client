import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-purple-700 via-blue-600 to-indigo-700 text-white py-10">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 container mx-auto px-4">
        <div className="text-center md:text-left">
          <h3 className="text-2xl font-bold">Serena AI</h3>
          <p className="text-gray-200 text-sm">
            Understand your emotions and stay motivated.
          </p>
        </div>

        <div className="flex gap-6 text-sm">
          <a href="#" className="hover:text-yellow-300 transition">
            Home
          </a>
          <a href="#" className="hover:text-yellow-300 transition">
            Analysis
          </a>
          <a href="#" className="hover:text-yellow-300 transition">
            Features
          </a>
          <a href="#" className="hover:text-yellow-300 transition">
            Contact
          </a>
        </div>

        <div className="flex gap-4 text-xl">
          <a href="#" className="hover:text-yellow-300 transition">
            <FaFacebookF />
          </a>
          <a href="#" className="hover:text-yellow-300 transition">
            <FaTwitter />
          </a>
          <a href="#" className="hover:text-yellow-300 transition">
            <FaInstagram />
          </a>
          <a href="#" className="hover:text-yellow-300 transition">
            <FaLinkedinIn />
          </a>
        </div>
      </div>

      <div className="mt-8 text-center text-gray-200 text-sm">
        © {new Date().getFullYear()} Serena AI. All rights reserved.
      </div>
    </footer>
  );
};
