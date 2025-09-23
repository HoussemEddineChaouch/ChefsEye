import React from "react";
import logo from "./assets/logoWebApp.png"; // Updated import path
import { Link } from "react-router-dom";
const Navbar = () => {
  // Function to handle the download
  const handleDownload = () => {
    // This assumes your presentation is in the public folder
    const link = document.createElement("a");
    link.href = "/chefs-eye-presentation.pdf"; // Path to your file in public folder
    link.download = "ChefsEye-Presentation.pdf"; // Name of the downloaded file
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white text-white flex items-center justify-between p-4 shadow-md">
      {/* Logo and Project Name */}
      <div className="flex items-center space-x-2">
        <img
          src={logo} // Your green logo
          alt="Chef'sEye logo" // Updated alt text for better accessibility
          className="w-14 h-11"
        />
        <span className="text-2xl font-bold text-green-800">Chef'sEye</span>
      </div>

      {/* Centered "Food System Recommendation" */}
      <div className="flex-grow text-center">
        <span className="text-green-800 font-medium text-lg">
          Food System Recommendation
        </span>
      </div>

      {/* Navigation Links */}
      <div className="space-x-2 flex items-center">
        <Link
          to="/"
          className="text-green-800 hover:bg-green-700 hover:text-white px-3 py-2 transition-all rounded-md text-lg font-medium"
        >
          Home
        </Link>

        <Link
          to="/model"
          className="text-green-800 hover:bg-green-700 hover:text-white transition-all px-3 py-2 rounded-md text-lg font-medium"
        >
          Info
        </Link>
        <a
          href="https://github.com/HoussemEddineChaouch"
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-800 hover:bg-green-700 hover:text-white px-3 py-2 transition-all rounded-md text-lg font-medium flex items-center gap-1"
        >
          GitHub
        </a>
        <button
          onClick={handleDownload}
          className="text-green-800 hover:bg-green-700 hover:text-white px-3 py-2 transition-all rounded-md text-lg font-medium flex items-center gap-1"
        >
          Presentation
        </button>
      </div>
    </div>
  );
};

export default Navbar;
