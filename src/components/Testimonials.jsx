// src/components/Testimonials.jsx
import React, { useRef } from "react";
import { testimonials } from "../utils/constants";

export default function Testimonials() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    const { scrollLeft, clientWidth } = scrollRef.current;
    const scrollAmount = clientWidth * 0.3;
    scrollRef.current.scrollTo({
      left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-12 flex flex-col min-h-[520px]">
      <div className="flex justify-between items-center px-4 sm:px-12">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl md:text-4xl font-bold mb-4">
            HEAR IT FROM OUR USERS
          </h2>
          <p className="text-sm sm:text-base sm:max-w-md">
            Discover the valuable feedback and testimonials from our satisfied
            clients about their experiences with us.
          </p>
        </div>
        <div className="hidden sm:flex space-x-4">
          <button
            onClick={() => scroll("left")}
            className="p-2 bg-gray-300 rounded-full hover:bg-gray-400 focus:outline-none"
            aria-label="Scroll Left"
          >
            <svg
              className="text-gray-700 w-5 h-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 448 512"
            >
              <path d="M257.5 445.1l-22.2 22.2c-9.4 9.4-24.6 9.4-33.9 0L7 273c-9.4-9.4-9.4-24.6 0-33.9L201.4 44.7c9.4-9.4 24.6-9.4 33.9 0l22.2 22.2c9.5 9.5 9.3 25-.4 34.3L136.6 216H424c13.3 0 24 10.7 24 24v32c0 13.3-10.7 24-24 24H136.6l120.5 114.8c9.8 9.3 10 24.8.4 34.3z"></path>
            </svg>
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-2 bg-gray-300 rounded-full hover:bg-gray-400 focus:outline-none"
            aria-label="Scroll Right"
          >
            <svg
              className="text-gray-700 w-5 h-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 448 512"
            >
              <path d="M190.5 66.9l22.2-22.2c9.4-9.4 24.6-9.4 33.9 0L441 239c9.4 9.4 9.4 24.6 0 33.9L246.6 467.3c-9.4 9.4-24.6 9.4-33.9 0l-22.2-22.2c-9.5-9.5-9.3-25 .4-34.3L311.4 296H24c-13.3 0-24-10.7-24-24v-32c0-13.3 10.7-24 24-24h287.4L190.9 101.2c-9.8-9.3-10-24.8-.4-34.3z"></path>
            </svg>
          </button>
        </div>
      </div>
      <div
        ref={scrollRef}
        className="flex gap-8 overflow-x-auto scrollbar-hide snap-x snap-mandatory px-4 sm:px-12 py-8"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {testimonials.map((t, index) => (
          <div key={index} className="snap-center flex-shrink-0 w-96">
            <div className="bg-white border-2 border-black rounded-lg p-6 transition-transform duration-300 hover:scale-105 cursor-pointer shadow-lg hover:shadow-xl w-full h-full">
              <div className="flex items-center mb-4">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-12 h-12 rounded-full border-2 border-black object-cover"
                />
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-black">{t.name}</h3>
                  <p className="text-sm text-gray-600">{t.role}</p>
                </div>
              </div>
              <p className="text-gray-800 mb-4 leading-relaxed">{t.text}</p>
              <div className="flex text-yellow-400">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <span key={i} className="text-lg">
                    ★
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
