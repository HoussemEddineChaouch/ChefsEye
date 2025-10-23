import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import bgFood from "./assets/backgroundFood.jpg";

function Hero() {
  const [activeButton, setActiveButton] = useState("Home");
  const navigate = useNavigate();
  const buttons = [
    {
      id: 1,
      name: "Home",
      path: "",
    },
    {
      id: 2,
      name: "About",
      path: "about",
    },
    {
      id: 3,
      name: "Github",
      path: "github",
    },
    {
      id: 4,
      name: "Presentation",
      path: "presentation",
    },
  ];

  return (
    <div
      className="font-poppins relative w-full h-[45vh] bg-no-repeat bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${bgFood})` }}
    >
      <div className="absolute top-0 left-0 w-full h-full bg-green-400/80"></div>

      <div className="relative z-20 text-gray-900 text-center">
        <h1 className="text-[40px] md:text-[48px] font-bold leading-tight">
          Discover Similar Foods
        </h1>
        <h2 className="mt-2 text-lg md:text-xl font-medium">
          Find the top 3 most similar dishes to your favorite food
        </h2>

        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          {buttons.map(({ id, name, path }) => (
            <button
              key={id}
              onClick={() => {
                setActiveButton(name);
                navigate(`/${path}`);
              }}
              className={`py-2 px-5  font-medium transition-all duration-200 
                  ${
                    activeButton === name
                      ? "bg-gray-900 text-white scale-105 shadow-lg"
                      : null
                  }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Hero;
