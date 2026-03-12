import { useState } from "react";
import "./App.css";

export default function App() {

  const duas = [
    "SubhanAllah",
    "Alhamdulillah",
    "Allahu Akbar",
    "Astaghfirullah",
    "La ilaha illallah",
    "Allahumma Barik"
  ];

  const [currentDua, setCurrentDua] = useState("Spin to receive a remembrance 🤲");
  const [spinning, setSpinning] = useState(false);
  const [history, setHistory] = useState([]);
  const [count, setCount] = useState(0);

  const spinWheel = () => {

    const audio = new Audio("https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg");

    setSpinning(true);
    audio.play();

    setTimeout(() => {

      const random = duas[Math.floor(Math.random() * duas.length)];

      setCurrentDua(random);

      setHistory([random, ...history]);

      setCount(count + 1);

      setSpinning(false);

    }, 2000);

  };

  const copyDua = () => {

    navigator.clipboard.writeText(currentDua);

  };

  const clearHistory = () => {

    setHistory([]);

  };

  return (

    <div className="min-h-screen bg-linear-to-br from-[#0f0f0f] via-[#1c1c1c] to-[#2b2b2b] flex items-center justify-center px-4 py-10 text-white">

      <div className="w-full max-w-md md:max-w-lg bg-[#1a1a1a]/80 backdrop-blur-xl border border-[#c6a15b]/20 rounded-3xl shadow-[0_0_40px_rgba(198,161,91,0.15)] p-6 md:p-8">

        <h1 className="text-2xl md:text-3xl text-center font-semibold tracking-widest text-[#d4af37] mb-6">
          Dua Spinner
        </h1>

        <div className="flex justify-center mb-6">

          <div
            className={`w-32 h-32 md:w-40 md:h-40 rounded-full flex items-center justify-center
            bg-linear-to-br from-[#d4af37] to-[#8c6a2b]
            text-black text-xl md:text-2xl font-bold
            shadow-[0_10px_40px_rgba(212,175,55,0.35)]
            transition-transform duration-2000
            ${spinning ? "rotate-1440" : ""}`}
          >
            🤲
          </div>

        </div>


        <div className="bg-[#121212] border border-[#c6a15b]/20 rounded-xl p-4 text-center mb-4">

          <p className="text-lg">{currentDua}</p>

        </div>


        <div className="flex flex-col md:flex-row gap-3 mb-4">

          <button
            onClick={spinWheel}
            disabled={spinning}
            className="flex-1 py-3 rounded-xl bg-linear-to-r from-[#d4af37] to-[#9b7a35] text-black font-medium hover:scale-105 transition"
          >
            {spinning ? "Spinning..." : "Spin"}
          </button>

          <button
            onClick={copyDua}
            className="flex-1 py-3 rounded-xl border border-[#d4af37] hover:bg-[#d4af37] hover:text-black transition"
          >
            Copy
          </button>

        </div>


        <div className="text-center text-sm text-gray-300 mb-4">

          Total Zikr Generated: <span className="text-[#d4af37] font-semibold">{count}</span>

        </div>


        <div className="bg-[#121212] border border-[#c6a15b]/20 rounded-xl p-4 max-h-40 overflow-y-auto">

          <div className="flex justify-between mb-2">

            <h2 className="text-sm text-[#d4af37]">History</h2>

            <button
              onClick={clearHistory}
              className="text-xs text-gray-400 hover:text-red-400"
            >
              Clear
            </button>

          </div>

          {history.length === 0 ? (
            <p className="text-xs text-gray-500">No duas yet</p>
          ) : (
            history.map((d, i) => (
              <p key={i} className="text-sm border-b border-gray-700 py-1">
                {d}
              </p>
            ))
          )}

        </div>

      </div>

    </div>

  );

}