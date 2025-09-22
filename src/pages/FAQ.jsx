// src/components/FaqSection.jsx
import React, { useState } from "react";
import { faqs } from "../utils/constants";

export default function FaqSection() {
  const [activeCategory, setActiveCategory] = useState("plan");
  const [openIndex, setOpenIndex] = useState(null);

  const categories = Object.keys(faqs);

  const toggleAnswer = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="px-8 md:px-16">
      <h1 className="text-2xl md:text-4xl font-bold text-center text-[#0A0B5C] mt-4 p-2 md:p-8">
        Frequently asked questions
      </h1>

      <div className="flex flex-col md:flex-row justify-center gap-12 py-8">
        <div className="md:w-1/4 bg-gradient-to-b rounded-3xl">
          <ul>
            {categories.map((category, index) => (
              <li
                key={category}
                onClick={() => {
                  setActiveCategory(category);
                  setOpenIndex(null);
                }}
                className={`flex items-center p-4 cursor-pointer 
                  ${
                    activeCategory === category
                      ? "bg-white text-blue-600"
                      : "bg-blue-500 text-white hover:bg-blue-600"
                  }
                  ${index === 0 ? "rounded-t-3xl" : ""}
                  ${index === categories.length - 1 ? "rounded-b-3xl" : ""}
                `}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </li>
            ))}
          </ul>
        </div>

        <div className="md:w-3/4 space-y-4 rounded-md">
          {faqs[activeCategory].map((faq, idx) => (
            <div key={idx} className="border rounded-lg overflow-hidden">
              <button
                onClick={() => toggleAnswer(idx)}
                className="w-full text-left p-4 flex justify-between items-center text-sm md:text-md font-semibold"
              >
                {faq.question}
                <span
                  className={`bg-blue-700 text-white rounded p-1 ml-1 transform transition-transform duration-200`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={`transition-transform ${
                      openIndex === idx ? "rotate-90" : "rotate-45"
                    }`}
                    height="1em"
                    width="1em"
                    viewBox="0 0 15 15"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M11.7816 4.03157C12.0062 3.80702 
                      12.0062 3.44295 11.7816 3.2184C11.5571 
                      2.99385 11.193 2.99385 10.9685 3.2184L7.50005 
                      6.68682L4.03164 3.2184C3.80708 2.99385 
                      3.44301 2.99385 3.21846 3.2184C2.99391 
                      3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 
                      7.49999L3.21846 10.9684C2.99391 11.193 
                      2.99391 11.557 3.21846 11.7816C3.44301 
                      12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 
                      8.31316L10.9685 11.7816C11.193 12.0061 
                      11.5571 12.0061 11.7816 11.7816C12.0062 
                      11.557 12.0062 11.193 11.7816 10.9684L8.31322 
                      7.49999L11.7816 4.03157Z"
                    />
                  </svg>
                </span>
              </button>

              {openIndex === idx && (
                <div className="p-4 text-gray-600 border-t-2 border-gray-200">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
