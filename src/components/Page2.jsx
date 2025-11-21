import React, { useState } from "react";
import sound from "../assets/sound.jpeg";

const Page2 = () => {
  const [number, setNumber] = useState(1);

  const rollDice = () => {
    const random = Math.floor(Math.random() * 6) + 1; // 1–6
    setNumber(random);
  };

  return (
    <div className="h-screen bg-amber-200 w-full">
      {/* Top Section */}
      <div className="flex justify-between p-10">
        <div className="text-7xl font-bold">
          <h1>0 total Score</h1>
        </div>

        {/* Numbers 1 to 6 */}
        <div className="text-7xl font-bold flex gap-5">
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <h1
              key={num}
              className={`
                ${number === num ? "text-black" : "text-gray-400"} 
                transition-all duration-200
              `}
            >
              {num}
            </h1>
          ))}
        </div>
      </div>

      {/* Dice Section */}
      <div className="flex justify-center items-center h-40 flex-col">
        <img src={sound} alt="image" className="w-40" />

        <button
          onClick={rollDice}
          className="mt-5 px-6 py-3 bg-black text-white rounded-lg"
        >
          Click to Roll Dice
        </button>
      </div>
    </div>
  );
};

export default Page2;
