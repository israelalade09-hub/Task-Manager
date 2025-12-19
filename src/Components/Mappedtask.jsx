import React from "react";
import deletelogo from "../assets/DelteImage.svg";
import { Link } from "react-router-dom";
import logo2 from "../assets/EditButton.svg";

const Mappedtask = ({ title, description, tag, _id }) => {
  return (
    <>
      <div className="flex justify-between items-center border-b-[0.5px] border-b-[#B8B6B6]">
        <h3
          className={` ${
            tag === "Urgent" ? "text-[#F38383]" : "text-[#73C3A6]"
          } text-[24px] md:text-[35px] font-family-Signika Negative font-weight-500]`}
        >
          {tag}
        </h3>
        <div className=" font-medium text-[24px] flex items-center gap-4 py-2 ">
          <button className="bg-[#974FD0] cursor-pointer text-white rounded-lg w-[50px] md:w-[126px] h-[40] md:h-[50px] flex items-center justify-center gap-2">
            <Link  to ={`/task-id/${_id}`} className="flex items-center gap-2 ">
              <img src={logo2} alt="edit button" />
              <span className=" hidden md:block ">Edit</span>
            </Link>
          </button>

          <button className=" border-[#974FD0] border cursor-pointer text-[#974FD0] rounded-lg w-[50px] md:w-[126px] h-[40] md:h-[50px]  flex items-center justify-center gap-2 ">
            <Link className=" flex items-center gap-2">
              <img src={deletelogo} alt="delete button" />
              <span className=" hidden md:block ">delete</span>
            </Link>
          </button>
        </div>
      </div>
      <h1 className=" py-2 font-[400] text-[28px] md:text-[35px] text-[#292929] font-family-Signika Negative">
        {title} 
      </h1>
      <p className=" text-18px md:text-[24] font-[400]  text-black font-family-Signika Negative ">
        {description}
      </p>
    </>
  );
};

export default Mappedtask;
