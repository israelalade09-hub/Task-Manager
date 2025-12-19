import React from "react";
import { Link } from "react-router-dom";
import Picture from "../assets/CoverImage.svg"
const CoverPage = () => {
  return (
    <div className=" wrapper grid lg:grid-cols-4 lg:gap-35 gap-10 items-center ">
      <section className="col-span-2 order-2  ">
        <div className="flex justify-center items-center">
          <img src={Picture} alt="central image" />
        </div>
      </section>

      <section className=" col-span-2 order-1  ">
        <h1 className="font-family-Signika Negative font-weight-500 text-[50px]">
          Manage your Tasks on <span className="text-[#974FD0] flex pt-[0.02px]">Task Duty</span>
        </h1>

        <p className=" md:w-[600px] mt-[20px] font-family-Signika Negative font-weight-400 text-[24px]  text-[#737171]">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Vero optio
          qui id aliquid debitis hic enim quibusdam nam autem! Praesentium
          minima veniam ullam, esse nulla, a, quis reprehenderit totam ipsam
          voluptatem amet! Sunt laudantium explicabo hic.
        </p>
        <button className="w-[201px] h-[50px] rounded-[8px] pt-[10px] bg-[#974FD0] text-[#FAF9FB] pr-[25px] pb-[15px] pl-[25px]  mt-[20px] font-family-Signika Negative font-weight-500 text-[24px] hover:bg-[#7a3fb0] transition-all duration-300">
          <Link to="/AllTask">
          Go to My Tasks
          </Link>
        </button>
      </section>
    </div>
  );
};

export default CoverPage;
