import { FaBuilding, FaHome } from "react-icons/fa";
import { GiBroom } from "react-icons/gi";
import { PiSprayBottleFill } from "react-icons/pi";

const Services = () => {
  return (
    <div className=" text-black flex flex-col items-center">
      <h1 className=" text-[clamp(16px,24px,488px)] font-bold mt-3 ">
        Our Services
      </h1>
      <div className=" flex flex-col sm:flex-row items-center gap-4 px-8 py-4">
        <div className="services-card">
          <FaHome size="1.5rem" />
          <div>
            <h2>Home Cleaning</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
          </div>
        </div>
        <div className="services-card">
          <FaBuilding size="1.5rem" />
          <div>
            <h2>Office Cleaning</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
          </div>
        </div>
        <div className="services-card">
          <PiSprayBottleFill size="1.5rem" />
          <div>
            <h2>Deep Cleaning</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
          </div>
        </div>
        <div className="services-card">
          <GiBroom size="1.5rem" />
          <div>
            <h2>Home Cleaning</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
