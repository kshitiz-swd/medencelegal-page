
import React, { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import legal from "../../public/assets/legal.webp";
import person_1 from "../../public/assets/person_1.webp";
import person_2 from "../../public/assets/person_2.webp";
import person_3 from "../../public/assets/person_3.webp";

export default function AboutSection() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1 1"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.section
      ref={ref}
      style={{ opacity }}
      className="about-section overflow-x-hidden py-8 px-4 md:py-12 md:px-12"
    >
      <div className="mx-auto flex flex-col lg:flex-row items-center justify-between space-y-12 lg:space-y-0">
        <motion.div
          className="about-text flex-1"
          initial={{ x: -80 }}
          whileInView={{ x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="w-full lg:w-[80%]">
            <div className="flex items-center mb-12 relative">
              <img
                alt="Person 1"
                className="w-10 h-10 rounded-full absolute top-0 left-0"
                src={person_1}
              />
              <img
                alt="Person 2"
                className="w-10 h-10 rounded-full absolute top-0 left-6"
                src={person_2}
              />
              <img
                alt="Person 3"
                className="w-10 h-10 rounded-full absolute top-0 left-12"
                src={person_3}
              />
            </div>
            <h1 className="text-2xl md:text-4xl font-bold mb-4 leading-tight">
              Welcome to Medence Legal.<br className="hidden lg:block" />
            </h1>
            <p className="text-sm md:text-base text-gray-600 mb-6">
              Just like insurance, you pay a simple fee upfront — and when
              trouble comes, we handle the legal fight for you.<br />
              No chasing lawyers. No high legal bills. Just peace of mind for
              tenants, consumers, and everyday legal needs.<br />
              It&apos;s like having a personal lawyer in your corner to tackle
              the world for you.
            </p>
          </div>
        </motion.div>
        <motion.div
          className="about-image flex-1 flex justify-end"
          initial={{ x: 80 }}
          whileInView={{ x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="rounded-3xl overflow-hidden shadow-lg w-full max-w-[500px] sm:w-[80%] lg:w-[80%]">
            <img
              alt="legal"
              className="object-cover max-h-[80vh] w-full"
              src={legal}
            />
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
