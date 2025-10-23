import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
const importAll = (r) => r.keys().map(r);
const images = importAll(
  require.context("./assets/slides", false, /\.(png|jpe?g|svg)$/)
);

// Optional: You can dynamically create slide titles/descriptions
const slides = images.map((img, index) => ({
  image: img,
  title: "Presentation about Chef’s Eye",
  description:
    "Deep learning-based system that leverages transfer learning to recognize and recommend dishes intelligently.",
}));

function Presentation() {
  return (
    <div className="w-full max-w-6xl mx-auto mt-6">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop
        spaceBetween={30}
        slidesPerView={1}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="flex flex-col md:flex-row items-center gap-6 p-6 bg-gray-50 rounded-lg shadow-md">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full md:w-1/2 h-64 object-cover rounded-lg"
              />
              <div className="flex flex-col gap-2 md:w-1/2 font-poppins">
                <h2 className="text-xl font-bold text-gray-900">
                  {slide.title}
                </h2>
                <p className="text-gray-700 max-w-[420px] mx-auto text-sm">
                  {slide.description}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default Presentation;
