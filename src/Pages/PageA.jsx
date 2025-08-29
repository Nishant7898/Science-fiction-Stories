import React, { useState, useEffect } from "react";
import bg from "../assets/second.jpg"
import { FaFantasyFlightGames } from "react-icons/fa";
const GamePage = () => {
  const [images, setImages] = useState([]);
  const dummyText = "Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. This is a dummy text that fits.";
  const apiUrl = "https://mxpertztestapi.onrender.com/api/sciencefiction"; // your API key

  useEffect(() => {
    fetch(apiUrl)
      .then((res) => res.json())
      .then((data) => {
        // Extract all images from each story's Image array
        const allImages = data.flatMap(story => story.Image || []);
        setImages(allImages);
      })
      .catch((err) => console.error("Error fetching API:", err));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-sky-900 font-sans text-white relative">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-transparent">
        <div className="flex items-center space-x-2">
          <FaFantasyFlightGames  className="w-8 text-blue-500 h-8" />
          <span className="font-bold text-xl text-white">BrainyLingo</span>
        </div>
        <div className="flex space-x-8 font-semibold text-slate-200">
          <a href="#">Home</a>
          <a href="#">Leaderboard</a>
          <a href="#">Daily Quiz</a>
          <a href="#">Genre</a>
        </div>
        <button className="px-6 py-2 rounded-full bg-blue-800 hover:bg-blue-900 transition border border-indigo-300">Sign Out</button>
      </nav>

      {/* Page Title */}
      <h2 className="text-3xl mt-4 text-center font-extrabold gradient-text">
        <span className="text-indigo-400">The Lost City</span> <span className="text-white">of</span> <span className="text-sky-300">Future Earth</span>
      </h2>

      {/* Game Mode Selector */}
      <div className="flex justify-center gap-6 mt-8 mb-6">
        <button className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-full text-lg flex items-center space-x-2">
          <span>🔍</span><span>Word Explorer</span>
        </button>
        <button className="px-6 py-2 bg-slate-800 rounded-full text-lg flex items-center space-x-2 border border-indigo-400">
          <span>🧑‍🚀</span><span>Story Adventure</span>
        </button>
        <button className="px-6 py-2 bg-pink-600 hover:bg-pink-700 rounded-full text-lg flex items-center space-x-2">
          <span>🧠</span><span>Brain Quest</span>
        </button>
      </div>

      {/* Main Interactive Card Grid Section */}
      <div className="flex justify-center gap-8 px-12">
        {/* Left Card */}
        <div className="flex-[1.3] bg-gradient-to-br from-slate-800 to-sky-700 rounded-xl shadow-lg p-6 relative">
          <h3 className="text-xl font-bold mb-2">Correction <span className="text-slate-300 text-base">(Noun)</span></h3>
          <p className="mb-4 text-sm text-slate-200">The story is about a city where we assume that a city known as <span className="text-indigo-300">correctionville</span>...</p>
          <img
            src={bg}
            alt="Main"
            className="w-full h-40 object-cover rounded mb-4"
          />
          <div className="mb-2 text-sm">
            <span className="font-semibold text-green-400">Synonyms:&nbsp;</span>
            <span className="text-green-200">hustle, idea, joy, step forward</span>
          </div>
          <div className="mb-2 text-sm">
            <span className="font-semibold text-rose-300">Antonyms:&nbsp;</span>
            <span className="text-rose-200">hustle, idea, joy, step forward</span>
          </div>
        </div>

        {/* Right Card Grid */}
        <div className="flex-[2] grid grid-cols-4 gap-4">
          {images.map((img, idx) => (
            <div key={idx} className="bg-gradient-to-br from-indigo-500 to-sky-500 rounded-lg p-2 flex flex-col items-center justify-center shadow hover:shadow-xl transition">
              <img
                src={`https://ik.imagekit.io/dev24/${img}`}
                alt={`img-${idx}`}
                className="h-24 w-full object-cover rounded mb-2"
              />
              <p className="text-xs text-slate-100 text-center">{dummyText}</p>
            </div>
          ))}
        </div>
      </div>

  
    </div>
  );
};

export default GamePage;
