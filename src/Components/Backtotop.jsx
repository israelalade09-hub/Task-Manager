import React from "react";
import { Link } from "react-router-dom";

const Backtotop = () => {
  function ontop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  return (
    <>
      <p
        onClick={ontop}
        className="cursor-pointer font-[400] text-[#974FD0] md:text-[26px] text-[20px] mt-[1709] underline text-center"
      >
        Back to top{" "}
      </p>
    </>
  );
};

export default Backtotop;
