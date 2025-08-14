import { IoPlayCircleOutline } from "react-icons/io5";
import hero_image from "./assets/hero-image.webp";
import { FaStar } from "react-icons/fa";
const Home = () => {
  return (
    <div
      className="hero min-h-screen justify-items-start place-items-end  "
      style={{
        backgroundImage: `url(${hero_image})`,
      }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content  flex-col items-start text-neutral-content pl-5 sm:pl-20 md:pl-40">
        <div className=" w-[80%] sm:w-[60%] flex flex-col gap-3">
          <h1 className=" glass w-[min(80%,20rem)] text-black text-center text-[min(3vw,18px)] font-medium p-[0.5em] rounded-full ">
            Professional Cleaning Services
          </h1>
          <h2 className=" text-[min(5vw,70px)] font-bold">
            Effortles Cleaning, Exceptional Results
          </h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
          <div className=" flex gap-2">
            <button className="btn bg-yellow-400 text-black border-none rounded-full p-[1em]">
              Book
            </button>
            <div className=" inline-flex items-center gap-1">
              <IoPlayCircleOutline /> <span>Watch Demo</span>
            </div>
          </div>
        </div>
        <div className=" flex items-center gap-3">
          <div className="avatar-group -space-x-4">
            <div className="avatar">
              <div className="w-6">
                <img src="https://img.daisyui.com/images/profile/demo/batperson@192.webp" />
              </div>
            </div>
            <div className="avatar">
              <div className="w-6">
                <img src="https://img.daisyui.com/images/profile/demo/spiderperson@192.webp" />
              </div>
            </div>
            <div className="avatar">
              <div className="w-6">
                <img src="https://img.daisyui.com/images/profile/demo/averagebulk@192.webp" />
              </div>
            </div>
            <div className="avatar">
              <div className="w-6">
                <img src="https://img.daisyui.com/images/profile/demo/wonderperson@192.webp" />
              </div>
            </div>
          </div>
          <div className=" flex flex-col justify-center ">
            <div className=" flex items-center ">
              <FaStar className=" text-yellow-500" />
              <FaStar className=" text-yellow-500" />
              <FaStar className=" text-yellow-500" />
              <FaStar className=" text-yellow-500" />
              <span className=" ml-1 text-sm">4.0</span>
            </div>
            <p className=" text-xs">200+ Happy clients</p>
          </div>
        </div>
        <div className=" flex gap-1 w-full justify-end flex-wrap">
          <div className=" glass text-xs  rounded-full text-center p-2">
            100% Satisfaction
          </div>
          <div className=" glass text-xs rounded-full  text-center p-2">
            Trusted Professionals
          </div>
          <div className=" glass text-xs rounded-full  text-center p-2">
            Flexible Scheduling
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
