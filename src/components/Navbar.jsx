import { Squash as Hamburger } from "hamburger-react";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="navbar absolute z-50 top-0 justify-between px-4 sm:px-20 md:px-40">
      <div className=" flex items-center gap-6 ">
        <span className="sm:hidden">
          {" "}
          <Hamburger size={25} toggled={isOpen} toggle={setIsOpen} />
        </span>
        <h1 className=" text-black font-medium text-2xl ">Clean Up</h1>
      </div>
      <div className="max-sm:hidden">
        <ul className=" menu-horizontal gap-5">
          <li>Home</li>
          <li>Services</li>
          <li>About</li>
          <li>Projects</li>
          <li>Contact</li>
        </ul>
      </div>

      <div className=" btn btn-md bg-white text-black rounded-xl border-none ">
        Book
      </div>
      <div
        className={` ${
          isOpen ? "block" : "hidden"
        } absolute top-0 left-0 w-[60%] h-[50vh] rounded-br-lg bg-black text-white`}
      >
        <Hamburger toggled={isOpen} toggle={setIsOpen} />
        <ul className=" menu gap-5">
          <li>Home</li>
          <li>Services</li>
          <li>About</li>
          <li>Projects</li>
          <li>Contact</li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
{
  /* <div>
        <ul className=" menu-horizontal gap-5">
          <li>Home</li>
          <li>Services</li>
          <li>About</li>
          <li>Projects</li>
          <li>Contact</li>
        </ul>
      </div> */
}
