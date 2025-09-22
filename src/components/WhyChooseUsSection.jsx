// src/components/WhyChooseUs.jsx
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <div
      ref={ref}
      className="my-8 mx-4 md:my-12 md:mx-12 bg-gray-900 rounded-3xl overflow-hidden"
    >
      <div className="py-8 px-6 md:px-24 text-center">
        <motion.h2
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-2xl md:text-4xl font-bold mb-4 text-white"
        >
          Why choose us?
        </motion.h2>
      </div>

      <div className="hidden sm:flex flex-col sm:flex-row relative min-h-[480px] justify-center items-center">
        <motion.div
          initial={{ x: -650, opacity: 1 }}
          animate={
            isInView ? { x: [-650, 0, -650], opacity: 1, scale: 1 } : {}
          }
          transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
          className="h-[380px] flex flex-col gap-4 w-full sm:w-96 absolute sm:top-12 sm:left-1/2 -translate-x-1/2 p-8 bg-[#90cce1] rounded-2xl shadow-lg"
        >
          <h3 className="text-xl sm:text-3xl ">Affordable Legal Solutions</h3>
          <p className="text-sm sm:text-base">
            Access premium legal services without stretching your budget.
          </p>
          <hr className="border-t border-gray-500" />
          <ul className="list-disc list-inside text-xs sm:text-sm">
            <li>Flexible plans to suit various financial needs.</li>
            <li>Transparent pricing with no hidden charges.</li>
            <li>Quality legal support at an unbeatable value.</li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ x: -650, opacity: 1 }}
          animate={isInView ? { x: [-650, 0, 0], opacity: 1 } : {}}
          transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
          className="h-[380px] flex flex-col gap-4 w-full sm:w-96 absolute sm:top-12 sm:left-1/2 -translate-x-1/2 p-8 bg-[#aad8e6] rounded-2xl shadow-lg z-10"
        >
          <h3 className="text-xl sm:text-3xl ">Expert and Personalized Support</h3>
          <p className="text-sm sm:text-base">
            Unmatched service from seasoned legal professionals tailored to your
            needs.
          </p>
          <hr className="border-t border-gray-500" />
          <ul className="list-disc list-inside text-xs sm:text-sm">
            <li>Diverse but expert lawyers.</li>
            <li>Best lawyer-client fit combination.</li>
            <li>Comprehensive solutions as per requirements.</li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ x: -650, opacity: 1 }}
          animate={isInView ? { x: [-650, 0, 650], opacity: 1 } : {}}
          transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
          className="h-[380px] flex flex-col gap-4 w-full sm:w-96 absolute sm:top-12 sm:left-1/2 -translate-x-1/2 p-8 bg-[#ebf7f5] rounded-2xl shadow-lg"
        >
          <h3 className="text-xl sm:text-3xl ">Always Here for Your Problems</h3>
          <p className="text-sm sm:text-base">
            Count on Medence for round-the-clock assistance and guidance.
          </p>
          <hr className="border-t border-gray-500" />
          <ul className="list-disc list-inside text-xs sm:text-sm">
            <li>24/7 customer support for all your queries.</li>
            <li>Timely updates and proactive communication.</li>
            <li>Accessible from wherever and whenever.</li>
          </ul>
        </motion.div>
      </div>

      <div className="flex flex-col sm:hidden -mt-8">
        <div className="flex flex-col gap-4 p-8 m-4 rounded-2xl bg-[#90cce1]">
          <h3 className="text-xl sm:text-3xl ">Affordable Legal Solutions</h3>
          <p className="text-sm sm:text-base">
            Access premium legal services without stretching your budget.
          </p>
          <hr className="border-t border-gray-500" />
          <ul className="list-disc list-inside text-xs sm:text-sm">
            <li>Flexible plans to suit various financial needs.</li>
            <li>Transparent pricing with no hidden charges.</li>
            <li>Quality legal support at an unbeatable value.</li>
          </ul>
        </div>

        <div className="flex flex-col gap-4 p-8 m-4 rounded-2xl bg-[#aad8e6]">
          <h3 className="text-xl sm:text-3xl ">Expert and Personalized Support</h3>
          <p className="text-sm sm:text-base">
            Unmatched service from seasoned legal professionals tailored to your
            needs.
          </p>
          <hr className="border-t border-gray-500" />
          <ul className="list-disc list-inside text-xs sm:text-sm">
            <li>Diverse but expert lawyers.</li>
            <li>Best lawyer-client fit combination.</li>
            <li>Comprehensive solutions as per requirements.</li>
          </ul>
        </div>

        <div className="flex flex-col gap-4 p-8 m-4 rounded-2xl bg-[#ebf7f5]">
          <h3 className="text-xl sm:text-3xl ">Always Here for You</h3>
          <p className="text-sm sm:text-base">
            Count on Medence for round-the-clock assistance and guidance.
          </p>
          <hr className="border-t border-gray-500" />
          <ul className="list-disc list-inside text-xs sm:text-sm">
            <li>24/7 customer support for all your queries.</li>
            <li>Timely updates and proactive communication.</li>
            <li>Accessible from wherever and whenever.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
