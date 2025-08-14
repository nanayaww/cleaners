import eco from "./assets/eco.webp";
import flexible from "./assets/flexible.webp";
import trust from "./assets/trust.webp";

const WhyChooseUs = () => {
  return (
    <div className=" flex flex-col items-center bg-white text-black">
      <h1 className=" text-[clamp(16px,24px,488px)] font-bold mt-3">
        Why Choose Us
      </h1>
      <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 sm:grid-rows-2 gap-3  px-8 py-4">
        <div className=" sm:col-span-2 sm:row-span-2 relative">
          <img
            className="rounded-lg w-full h-auto"
            src={eco}
            alt="eco-cleaning"
          />

          <div className="absolute inset-0 rounded-lg bg-gradient-to-b from-black/10 to-black/70 z-10"></div>

          {/* The text is the top layer */}
          <div className="absolute z-20 bottom-0 p-4 text-white">
            <h2 className="text-xl font-bold">Eco-Friendly Products</h2>
            <p>Safe for you and the planet</p>
          </div>
        </div>
        <div className=" sm:col-span-1 sm:row-span-1 relative">
          <img
            className="rounded-lg w-full h-auto"
            src={flexible}
            alt="eco-cleaning"
          />

          <div className="absolute inset-0 rounded-lg bg-gradient-to-b from-black/10 to-black/70 z-10"></div>

          {/* The text is the top layer */}
          <div className="absolute z-20 bottom-0 p-4 text-white">
            <h2 className="text-xl font-bold">Flexible Scheduling</h2>
            <p>Weekly, Bi-Weekly, Monthly, or One-time cleaning</p>
          </div>
        </div>
        <div className=" sm:col-span-1 sm:row-span-1 relative">
          <img
            className="rounded-lg w-full h-auto"
            src={trust}
            alt="eco-cleaning"
          />

          <div className="absolute inset-0 rounded-lg bg-gradient-to-b from-black/10 to-black/70 z-10"></div>

          {/* The text is the top layer */}
          <div className="absolute z-20 bottom-0 p-4 text-white">
            <h2 className="text-xl font-bold">Trusted Professionals</h2>
            <p>Background-checks and well trained cleaners</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;
