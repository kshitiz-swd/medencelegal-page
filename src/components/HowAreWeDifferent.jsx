import React, { useEffect, useState } from "react";
import logo from "../../public/assets/logo.webp"; 
import { comparison } from "../utils/constants";

export default function HowAreWeDifferent() {
  const phrases = [
    " We Stand Out",
    " We Compare",
    " Are We Different?"
  ];

  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopIndex, setLoopIndex] = useState(0); 
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentPhrase = phrases[loopIndex % phrases.length];


    const timeout = setTimeout(() => {
      if (!isDeleting && charIndex < currentPhrase.length) {
        setText(currentPhrase.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      } else if (isDeleting && charIndex > 0) {
        setText(currentPhrase.slice(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      } else if (!isDeleting && charIndex === currentPhrase.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setLoopIndex(loopIndex + 1); 
      }
    }, 120);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, loopIndex, phrases]);

  return (
    <section className="py-8 px-4 md:py-12 md:px-12">
      <div className="mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#0A0B5C] mb-8 min-h-[3rem] flex items-center justify-center">
          How
          {text}
          <span className="animate-pulse ml-1 text-[#0A0B5C]">|</span>
        </h2>

        <div className="grid grid-cols-3">
          <div></div>

          <div className="px-1 md:px-2 bg-green-50">
            <div className="text-base md:text-xl bg-green-50 text-[#0A0B5C] font-semibold py-3 px-2 md:px-4 text-center rounded-md flex justify-center items-center">
              <img
                alt="Medence logo"
                loading="lazy"
                width="40"
                height="40"
                decoding="async"
                className="object-contain md:w-[60px] md:h-[60px]"
                src={logo}
              />
              <span className="hidden sm:inline-block ml-2">
                Medence&nbsp;Legal
              </span>
            </div>
          </div>

          <div className="pl-1 md:pl-2">
            <div className="text-xs sm:text-sm md:text-xl bg-red-100 text-red-800 font-medium py-3 px-1 sm:px-2 md:px-4 text-center rounded-md flex justify-center items-center h-full">
              <span className="leading-tight text-center">
                Other <span className="block sm:inline">"Typical"</span> Lawyers
              </span>
            </div>
          </div>

          {comparison.map((row, index) => (
            <React.Fragment key={index}>
              <div className="border-y border-gray-200 pr-1 md:pr-2">
                <div className="py-4 px-2 md:px-4 text-gray-900 bg-white font-medium text-xs sm:text-base md:text-xl">
                  {row.label}
                </div>
              </div>

              <div className="px-1 md:px-2 border-y border-gray-200 bg-green-50">
                <div className="py-4 px-2 md:px-4 text-center bg-green-50 font-medium text-xs sm:text-base md:text-xl">
                  {row.medence}
                </div>
              </div>

              <div className="pl-1 md:pl-2 border-y border-gray-200">
                <div className="py-4 px-1 sm:px-2 md:px-4 text-center bg-red-50 h-full font-medium text-xs sm:text-sm md:text-xl">
                  {row.others}
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
