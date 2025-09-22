// src/components/TrustedByUsers.jsx
import React from "react";

export default function TrustedByUsers() {
  return (
    <section className="py-8 px-4 md:py-12 md:px-12 bg-white flex flex-col items-center">
      <h2 className="text-2xl md:text-4xl font-bold mb-4 text-center">
        TRUSTED BY OUR USERS
      </h2>
      <p className="mb-6 text-gray-600 text-sm md:text-base text-center">
        Medence Legal is backed by results, not just words
      </p>
      <div className="flex flex-col md:flex-row justify-around space-y-6 md:space-y-0 md:space-x-48 bg-white shadow-md border-t rounded-lg p-6 md:p-24 border-gray-200 w-full">
        <div className="text-center">
          <p className="text-2xl md:text-6xl font-bold text-blue-700">27.45+</p>
          <p className="text-gray-600 text-sm md:text-base">
            crore worth of assets under <br /> litigation handled
          </p>
        </div>
        <div className="text-center">
          <p className="text-2xl md:text-6xl font-bold text-blue-700">73,000</p>
          <p className="text-gray-600 text-sm md:text-base">
            Average Money Saved per User
          </p>
        </div>
        <div className="text-center">
          <p className="text-2xl md:text-6xl font-bold text-blue-700">4.83</p>
          <p className="text-gray-600 text-sm md:text-base">Average Rating</p>
        </div>
      </div>
    </section>
  );
}
