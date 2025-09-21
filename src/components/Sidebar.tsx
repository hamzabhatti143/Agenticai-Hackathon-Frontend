import React from "react";
import { CgProfile } from "react-icons/cg";
import { FaChartSimple, FaHouse, FaRocket } from "react-icons/fa6";
import { IoIosLogIn } from "react-icons/io";

const sidebar = () => {
  return (
    <>
      <div className="h-screen rounded-xl p-8 text-center w-1/4 bg-[linear-gradient(to_bottom_right,#060B26_0%,#1A1F37_78%,#1A1F3700_140%)]">
        <h3 className="text-white font-medium bg-gradient-to-r from-[#ffffffff] to-[#757A8C00] bg-clip-text border-b pb-6">
          VISION UI FREE
        </h3>

        <div className="pt-12">
          <div className="w-full h-16 flex items-center justify-center gap-4">
            <FaHouse className="text-[#0075FF] bg-[#1A1F37] p-2.5 text-5xl rounded-full" />
            <h4 className="text-white text-lg">Dashboard</h4>
          </div>

          <div className="w-full h-16 flex items-center justify-center gap-4">
            <FaChartSimple className="text-white bg-[#0075FF] p-2.5 text-5xl rounded-full" />
            <h4 className="text-white text-lg">Data Table</h4>
          </div>
        </div>

        <div className="pt-8">
          <div className="w-full h-16 flex items-center justify-center gap-2">
            <h4 className="text-white font-medium">ACCOUNT PAGES</h4>
          </div>

          <div className="w-full h-16 flex items-center justify-center gap-8">
            <CgProfile className="text-white bg-[#0075FF] p-2.5 text-5xl rounded-full" />
            <h4 className="text-white text-lg">Profile</h4>
          </div>

          <div className="w-full h-16 flex items-center justify-center gap-8">
            <IoIosLogIn className="text-white bg-[#0075FF] p-2.5 text-5xl rounded-full" />
            <h4 className="text-white text-lg">Sign In</h4>
          </div>

          <div className="w-full h-16 flex items-center justify-center gap-8">
            <FaRocket className="text-white bg-[#0075FF] p-2.5 text-5xl rounded-full" />
            <h4 className="text-white text-lg">Sign up</h4>
          </div>
        </div>
      </div>
    </>
  );
};

export default sidebar;
