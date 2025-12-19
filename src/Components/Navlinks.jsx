import React from "react";
import { Link, useMatch } from "react-router-dom";
import picture from "../assets/ProfilePicture.svg"

const Navlinks = () => {
  const matchAllTask = useMatch("/AllTask");
  const matchNewTask = useMatch("/New-task");
  return (
    <>
      <div className=" flex items-center gap-10">
        <ul className=" hidden md:flex items-center gap-10 font-[500] text-[30px] text-[#292929]">
          {!matchAllTask && <Link to={"/AllTask"}>All Tasks</Link>}
          {!matchNewTask && <Link to={"/New-task"}>New Task</Link>}
          <img src={picture} alt="img " />
        </ul>
      </div>
      <div className=" md:hidden dropdown dropdown-|bottom dropdown   ">
        <div tabIndex={0} role="button" className="btn m-1 bg-[#974FD0]">
          <img
            src={picture}
            alt="button"
            className=" hidden md:block py-10"
          />
        </div>
        <ul
          tabIndex="-1"
          className="dropdown-content menu bg-base-100 rounded-md z-1 w-52 p-2 shadow-sm"
        >
          {!matchAllTask && <Link to={"/AllTask"}>All Tasks</Link>}
          {!matchNewTask && <Link to={"/New-task"}>New Task</Link>}
        </ul>
      </div>
    </>
  );
};

export default Navlinks;
