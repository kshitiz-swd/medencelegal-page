import React from "react";

export default function BookCallModal({ modalIsOpen, closeOpenModal }) {
  return (
    <>
      {modalIsOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-[400px] max-w-full shadow-lg overflow-hidden relative">
            <button
              onClick={() => closeOpenModal(false)}
              className="absolute z-10 top-1 right-2 text-gray-100 hover:text-gray-800 cursor-pointer"
            >
              ✖
            </button>
            <iframe
              src="https://tally.so/popup/nPWAb5?alignLeft=1"
              frameBorder="0"
              title="Book a Call"
              className="w-full h-[675px]"
              allow="fullscreen"
              scrolling="yes"
            ></iframe>
          </div>
        </div>
      )}
    </>
  );
}
