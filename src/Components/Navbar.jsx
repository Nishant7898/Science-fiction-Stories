import React from "react";
import { Link } from "react-router-dom";
import { FaFantasyFlightGames } from "react-icons/fa";

const Navbar = () => {
  return (
    <div className="fixed  w-[90rem] py-10">
      <div className="items-center flex justify-between w-full"> 
        <h2 className="text-white flex items-center font-mono px-5 gap-2 py-3 font-extrabold text-3xl"><FaFantasyFlightGames className="text-blue-500"/>BrainyLingo</h2>
        <div className="text-white flex">
          <p className="p-2">Home</p>
          <p className="p-2">LeaderBoard</p>
          <p className="p-2">Daily Quiz</p>
          <p className="p-2">Stories</p>
          <p className="p-2">Genre</p>
        </div>
        <button className="bg-gradient-to-r from-indigo-600 to-sky-400 p-2 px-5 rounded-4xl">
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default Navbar;
