// src/components/Header.jsx
import { NavLink } from "react-router-dom";
import logo from "../../public/assets/logo.webp";
import arrow from "../../public/assets/arrow.webp";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import BookCallModal from "./BookACall";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [modalIsOpen, setModalIsOpen] = useState(false);

  return (
    <nav className="flex flex-row justify-between items-center px-6 lg:px-12 bg-white relative">
      <div className="flex flex-row items-center gap-8">
        <div>
          <NavLink to="/">
            <img
              alt="logo"
              loading="lazy"
              width="100"
              height="100"
              decoding="async"
              className="object-contain"
              src={logo}
            />
          </NavLink>
        </div>

        <ul className="hidden lg:flex flex-row gap-4 text-[#0A0B5C]">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `px-2 py-2 border-b-2 transition-all ${
                  isActive
                    ? "border-[#0A0B5C] text-[#0A0B5C]"
                    : "border-transparent text-gray-600 hover:border-[#0A0B5C] hover:text-[#0A0B5C]"
                }`
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/faqs"
              className={({ isActive }) =>
                `px-2 py-2 border-b-2 transition-all ${
                  isActive
                    ? "border-[#0A0B5C] text-[#0A0B5C]"
                    : "border-transparent text-gray-600 hover:border-[#0A0B5C] hover:text-[#0A0B5C]"
                }`
              }
            >
              FAQs
            </NavLink>
          </li>
        </ul>
      </div>

      <div className="lg:hidden">
        <button className="focus:outline-none" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? (
            <X className="w-6 h-6 text-[#0A0B5C]" />
          ) : (
            <Menu className="w-6 h-6 text-[#0A0B5C]" />
          )}
        </button>
      </div>

      <button
        className="hidden lg:flex px-4 py-2 text-[#0A0B5C] hover:text-blue-800 transition-all flex-row items-center justify-center gap-2"
        onClick={() => setModalIsOpen(true)}
      >
        Book A Call
        <img src={arrow} alt="arrow" className="object-contain w-6 h-6" />
      </button>

      {isOpen && (
        <div className="absolute top-[100%] left-0 w-full bg-white shadow-lg lg:hidden z-20">
          <ul className="flex flex-col items-center gap-4 py-4 text-[#0A0B5C]">
            <li>
              <NavLink
                to="/"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-2 border-b-2 transition-all ${
                    isActive
                      ? "border-[#0A0B5C] text-[#0A0B5C]"
                      : "border-transparent text-gray-600 hover:border-[#0A0B5C] hover:text-[#0A0B5C]"
                  }`
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/faqs"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-2 border-b-2 transition-all ${
                    isActive
                      ? "border-[#0A0B5C] text-[#0A0B5C]"
                      : "border-transparent text-gray-600 hover:border-[#0A0B5C] hover:text-[#0A0B5C]"
                  }`
                }
              >
                FAQs
              </NavLink>
            </li>
            <li>
              <button
                className="px-4 py-2 text-[#0A0B5C] hover:text-blue-800 transition-all flex flex-row items-center gap-2"
                onClick={() => setModalIsOpen(true)}
              >
                Book A Call
                <img src={arrow} alt="arrow" className="object-contain w-6 h-6" />
              </button>
            </li>
          </ul>
        </div>
      )}
      <BookCallModal modalIsOpen={modalIsOpen} closeOpenModal={setModalIsOpen} />
    </nav>
  );
}
