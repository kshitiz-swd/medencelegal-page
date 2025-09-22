import React, { useState } from "react";
import { motion } from "framer-motion";
import lawyer from "../../public/assets/lawyer.webp";
import arrow from "../../public/assets/arrow.webp";
import BookCallModal from "./BookACall";

export default function HeroSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <main className="min-h-[calc(100vh-100px)] relative flex items-center justify-between px-4 sm:px-12 py-12 sm:py-0 max-w-full overflow-hidden">
      <div
        className="absolute top-[-100px] right-0 w-1/3 h-[878.4px] sm:h-screen bg-gradient-to-br from-yellow-100 to-yellow-100 opacity-70 -z-10"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 100%)" }}
      ></div>

      <motion.div
        initial={{ x: 200, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.7, ease: "easeOut" }}
        className="absolute bottom-0 right-0 sm:right-32 hidden sm:block max-w-none"
      >
        <img
          alt="Lawyer"
          loading="lazy"
          width="750"
          height="750"
          decoding="async"
          className="w-[80vh] max-w-none"
          src={lawyer}
        />
      </motion.div>

      <div className="w-full sm:w-1/2 flex flex-col gap-8 z-10">
        <motion.h1
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-4xl sm:text-5xl lg:text-7xl font-bold text-[#0A0B5C] text-center sm:text-left"
        >
          Medence Legal
        </motion.h1>

        <motion.p
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" }}
          className="text-lg sm:text-xl lg:text-3xl text-gray-500 text-center sm:text-left"
        >
          Your Personal Lawyer. On <br /> Your Side, Always.
        </motion.p>

        <motion.div
          initial={{ y: 200, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.7, ease: "easeOut" }}
          className="sm:hidden w-full flex justify-center"
        >
          <img
            alt="Lawyer"
            loading="lazy"
            width="750"
            height="750"
            decoding="async"
            className="w-[85vw] max-w-[360px] h-auto"
            src={lawyer}
          />
        </motion.div>

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.7, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <button className="px-6 sm:px-8 py-4 text-[#0A0B5C] font-semibold bg-yellow-100 rounded-full shadow hover:bg-yellow-200 transition">
            Check Plans
          </button>
          <button
            className="border-2 border-[#0A0B5C] sm:border-0 flex items-center justify-center gap-2 px-6 sm:px-8 py-4 text-[#0A0B5C] font-semibold rounded-full hover:bg-gray-200 transition"
            onClick={() => setIsOpen(true)}
          >
            Book a Call
            <img
              alt="arrow"
              loading="lazy"
              width="32"
              height="32"
              decoding="async"
              className="object-contain"
              src={arrow}
            />
          </button>
        </motion.div>
      </div>

      <BookCallModal modalIsOpen={isOpen} closeOpenModal={setIsOpen} />
    </main>
  );
}
