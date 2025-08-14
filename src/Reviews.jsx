import React from "react";

const Reviews = () => {
  return (
    <div className="bg-white text-black flex flex-col items-center mt-3">
      <h1 className=" text-[clamp(16px,24px,488px)] font-bold text-center ">
        {" "}
        What Clients Says About Us
      </h1>
      <div className="w-full inline-flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 px-8 py-4 ">
        <div className=" reviews-card">
          <div className=" flex flex-col items-center gap-2 ">
            <img
              className=" w-15 rounded-full "
              src="https://img.daisyui.com/images/profile/demo/wonderperson@192.webp"
              alt=""
            />
            <p className=" text-lg font-medium">Sall</p>
          </div>
          <div>
            <p>
              "The team was friendly and efficient. My apartment has never
              looked better! Will definitely book again."
            </p>
          </div>
        </div>
        <div className=" reviews-card">
          <div className=" flex flex-col items-center gap-2">
            <img
              className=" w-15 rounded-full "
              src="https://img.daisyui.com/images/profile/demo/wonderperson@192.webp"
              alt=""
            />
            <p className=" text-lg font-medium">Alex</p>
          </div>
          <div>
            <p>
              "Quick response and great attention to detail. Highly satisfied
              with the cleaning service provided."
            </p>
          </div>
        </div>
        <div className=" reviews-card">
          <div className=" flex flex-col items-center gap-2">
            <img
              className=" w-15 rounded-full "
              src="https://img.daisyui.com/images/profile/demo/wonderperson@192.webp"
              alt=""
            />
            <p className=" text-lg font-medium">Maria</p>
          </div>
          <div>
            <p>
              "Professional and trustworthy cleaners. My house feels fresh and
              welcoming after every visit."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
