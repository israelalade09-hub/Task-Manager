import React from "react";
import { Link, useMatch } from "react-router-dom";
import Navlogo from "../assets/TaskDutyLogo.svg";
import Navlinks from "../Components/Navlinks";

const Navbar = () => {
  const matchAllTask = useMatch("/AllTask");
  const matchNewTask = useMatch("/New-task");
  return (
    <nav className="wrapper h-[100px] flex justify-between border-b-1 border-solid border-b-[#B8B6B6]">
      <div className="flex  ">
        <Link to={"/"} className="flex items-center gap-2">
          <img src={Navlogo} alt="Navbar Logo" className="w-[39px] md:[30px]" />
          <span className=" font-[600] font-semibold text-[42px] font-family-Signika Negative text-[#2D0050] md:text-[40px]">
            Task Duty
          </span>
        </Link>
      </div>
      {<Navlinks />}
    </nav>
  );
};

export default Navbar;
