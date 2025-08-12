import React from "react";
import { assets } from "../assets/assets";

const Navbar = () => {
  return (
    <>
      <div className="w-full flex justify-between items-center font-semibold">
        <div className="flex items-center gap-2">
          <img
            className="w-8 bg-sky-950 p-2 rounded-2xl cursor-pointer"
            src={assets.arrow_left}
            alt=""
          />
          <img
            className="w-8 bg-sky-950 p-2 rounded-2xl cursor-pointer"
            src={assets.arrow_right}
            alt=""
          />
        </div>
        <div className="flex items-center gap-4">
          <p className="bg-white text-black text-[15px] px-4 py-1 rounded-2xl hidden md:block cursor-pointer">
            Explore Podcasts
          </p>
          <p className="bg-sky-950 text-white w-7 h-7 rounded-full flex items-center justify-center">
            S
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-4">
        <p className="bg-white text-black px-4 py-1 rounded-2xl cursor-pointer">
          All
        </p>
        <p className="bg-sky-950 text-white px-4 py-1 rounded-2xl cursor-pointer">
          Podcasts
        </p>
        <p className="bg-sky-950 text-white px-4 py-1 rounded-2xl cursor-pointer">
          Podlists
        </p>
      </div>
    </>
  );
};

export default Navbar;
