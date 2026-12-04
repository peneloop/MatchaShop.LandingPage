import React from "react";
import { Leaf } from "lucide-react";
import { ArrowBigRight } from "lucide-react";
const Navbar = () => {
  return (
    <div
      className="flex justify-between items-center px-4 sm:px-12 lg:px-24 xl:px-40 py-4 sticky top-0 z-20
  backdrop-blur-xl font-medium bg-[#FFFBE2]/50"
    >
      <a href="/" className="flex text-2xlS">
        <span>
          <span>
            <Leaf className="w-6 h-6" strokeWidth={2.5} />
            Match
          </span>
          <span> &Co</span>
        </span>
      </a>
    </div>
  );
};

export default Navbar;
