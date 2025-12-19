import React from "react";
import logo3 from "../assets/BackArrow.svg";
import { Link } from "react-router-dom";
import Backtotop from "../Components/Backtotop";

const Form = ({ formTitle, formData, onChange, onSubmit }) => {
  return (
    <>
      <div>
        <div className=" flex items-center gap-4 pb-15">
          <Link to="/Alltask" className="flex items-center gap-4 ">
            <img
              src={logo3}
              alt="pls image"
              className=" w-[15px] md:w-[18px] h-[26px] md:h-9"
            />
          </Link>
          <Link to="/Alltask">
            <span className="font-medium text-[35px] md:text-[50px] text-shadow-black">
              {formTitle}
            </span>
          </Link>
        </div>
        <form onSubmit={onSubmit} className=" flex flex-col gap-10 md:gap-20">
          <div className=" relative">
            <label
              htmlFor="task-title"
              className=" absolute bottom-15 left-9 bg-white font-[400] text-[30px] text-[#9C9C9C] "
            >
              Task Title
            </label>
            <input
              className=" w-full border-1 border-[#B8B6B6] rounded-[5px] h-[84px] ps-10 placeholder:text-[#cccccc] placeholder:text-20px md:placeholder:text-[22px] placeholder:font-400"
              type="text"
              placeholder="E.g Project Defense, Assingment .... "
              id="task-title"
              value={formData.title}
            />
          </div>
          <div className="relative">
            <label
              htmlFor="description"
              className="  absolute bottom-58 left-9 bg-white font-[400] text-[30px] text-[#9C9C9C]  "
            >
              {" "}
              Description
            </label>
            <textarea
              name="description"
              id="description"
              value={formData.description}
              onChange={onChange}
              className=" w-full border-1 border-[#B8B6B6] rounded-[5px] h-[250px] outline-none ps-10 placeholder:text-[#cccccc] placeholder:text-20px md:placeholder:text-[22px] placeholder:font-400 placeholder:pt-9"
              placeholder="Briefly Describe your task ....."
            ></textarea>
          </div>
          <div className=" relative">
            <label
              htmlFor="tag"
              className=" absolute bottom-15 left-9 bg-white font-[400] text-[30px] text-[#9C9C9C] "
            >
              Tag
            </label>
            <select name="tag" id="tag" className=" w-full border-1 border-[#B8B6B6] rounded-[15px] h-[84px] outline-none ps-10">
                value={formData.tag} onChange={onChange}
                <option value="" disabled  className="text-red-800 font-[400] text-[22px]  "> Urgent Important</option>
                
                <option value="Urgent">Urgent</option>
                <option value="Important">Important</option>
                

             </select>
            
          </div>
          <div>
             <button className="text-[#FAF9FB] text-[35px] md:text-[40px] bg-[#974FD0] h-[70px] w-full rounded-[15px] shadow-2xl">Done</button>
          </div>
        </form>
        <Backtotop  className="fixed bottom-10 right-10"/>
      </div>
    </>
  );
};

export default Form;
