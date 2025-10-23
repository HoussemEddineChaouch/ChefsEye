import React from "react";

function Footer() {
  return (
    <footer className="absolute bottom-0 left-0 w-full text-center text-gray-900 mb-2 font-poppins text-sm ">
      © {new Date().getFullYear()} Chef's Eye Chaouch Houssem Eddine. All rights
      reserved.
    </footer>
  );
}

export default Footer;
