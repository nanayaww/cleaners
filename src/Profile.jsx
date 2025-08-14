import profile_1 from "./assets/profile-1.jpg";
import profile_2 from "./assets/profile-2.jpg";
import profile_3 from "./assets/profile-3.webp";
const Profile = () => {
  return (
    <div className=" bg-white text-black flex flex-col items-center mt-3">
      <h1 className="text-[clamp(16px,24px,488px)] text-center font-bold">
        Meet Our Professional Team
      </h1>
      <div className=" flex flex-col sm:flex-row gap-4 px-8 py-4">
        <div className=" relative sm:w-1/3">
          <img
            className=" rounded-lg w-full min-h-full"
            src={profile_1}
            alt="eco-cleaning"
          />

          <div className="profile-card ">
            <h2 className="text-xl font-bold">Hailey</h2>
            <p>Deep Cleaning Expert</p>
          </div>
        </div>
        <div className=" relative sm:w-1/3">
          <img
            className="rounded-lg w-full min-h-full"
            src={profile_2}
            alt="eco-cleaning"
          />

          <div className="profile-card ">
            <h2 className="text-xl font-bold">Tina</h2>
            <p>Office Cleaning Coordinator</p>
          </div>
        </div>
        <div className=" relative sm:w-1/3">
          <img
            className="rounded-lg w-full sm:min-h-full"
            src={profile_3}
            alt="eco-cleaning"
          />

          <div className="profile-card ">
            <h2 className="text-xl font-bold">Jack</h2>
            <p>Residential Cleaning Specialist</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
