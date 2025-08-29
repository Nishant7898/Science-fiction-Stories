import React from "react";
import bg from "../assets/bg.jpg";
import Cards from "../Components/Cards";

const Home = () => {
  return (
    <div className="h-[70rem]">
      <div
        className="h-[35rem] items-center text-center "
        style={{
          backgroundImage: `url(${bg})`,
          backgroundSize: "cover",
          height: "50%",
        }}
      >
        <h2 className=" text-white text-4xl font-bold py-[10rem]">
          {" "}
          Science Fiction Stories
        </h2>
        <div className="space-x-3">
          <button className=" p-1 rounded-2xl  px-5 bg-sky-400 ">New</button>
          <button className=" p-1 rounded-2xl px-5 bg-yellow-500">In Progress</button>
          <button className=" p-1 rounded-2xl px-5 bg-green-500">Completed</button>
          <button className=" p-1 rounded-2xl px-5 bg-gradient-to-r from-indigo-500 to-sky-300">Clear All</button>
        </div>
         
      </div>
     <div className="h-[35rem]"><Cards/></div>
    </div>
  );
};

export default Home;
