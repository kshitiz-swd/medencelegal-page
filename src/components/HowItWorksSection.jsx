
import { howItWorks } from "../utils/constants";

export default function HowItWorks() {
  return (
    <div className="mx-auto px-6 py-12 text-center">
      <h2 className="text-2xl md:text-4xl font-bold mb-12 text-[#080414]">
        How It Works
      </h2>
      <div className="relative grid grid-cols-1 md:grid-cols-5 gap-8">
        {howItWorks.map((step, index) => (
          <div key={step.id} className="relative flex flex-col items-center">
            <div
              className="w-16 h-16 flex items-center justify-center rounded-full mb-2"
              style={{ backgroundColor: "#080414" }}
            >
              <svg
                className={`text-white text-2xl ${
                  step.flip ? "transform -scale-x-100" : ""
                }`}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 512 512"
                width="1em"
                height="1em"
                fill="currentColor"
              >
                {step.icon}
              </svg>
            </div>
            <h3 className="font-semibold text-lg mb-2 text-[#080414]">
              {step.title}
            </h3>
            <p className="text-gray-400 text-center">{step.description}</p>
            {index < howItWorks.length - 1 && (
              <div
                className="absolute hidden md:block w-px h-16 border-dotted border-gray-600"
                style={{
                  top: "6rem",
                  left: "50%",
                  transform: "translateX(-50%)",
                }}
              ></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
