"use client";

import { useState } from "react";

export default function ControlPanel() {
  const [year, setYear] = useState("2050");
  const [power, setPower] = useState(80);
  const [stability, setStability] = useState(true);

  return (
    <div className="rounded-3xl border border-cyan-400/20 bg-black/40 p-8 backdrop-blur-xl">
      
      <h2 className="text-3xl font-bold text-cyan-300">
        Time Travel Control Panel
      </h2>

      {/* YEAR SELECTOR */}
      <div className="mt-6">
        <label className="text-sm text-zinc-400">Destination Year</label>

        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="mt-2 w-full rounded-2xl border border-cyan-400/30 bg-black p-4 text-white outline-none"
        >
          <option>1980</option>
          <option>2005</option>
          <option>2050</option>
          <option>3000</option>
        </select>
      </div>

      {/* POWER SLIDER */}
      <div className="mt-6">
        <label className="text-sm text-zinc-400">
          Temporal Power: {power}%
        </label>

        <input
          type="range"
          min="0"
          max="100"
          value={power}
          onChange={(e) => setPower(Number(e.target.value))}
          className="w-full accent-cyan-400"
        />
      </div>

      {/* STABILITY SWITCH */}
      <div className="mt-6 flex items-center justify-between">
        <span className="text-sm text-zinc-400">
          Timeline Stability
        </span>

        <button
          onClick={() => setStability(!stability)}
          className={`rounded-full px-5 py-2 text-sm transition ${
            stability
              ? "bg-green-400 text-black"
              : "bg-red-500 text-white"
          }`}
        >
          {stability ? "STABLE" : "UNSTABLE"}
        </button>
      </div>

      {/* ACTION BUTTON */}
      <button className="mt-8 w-full rounded-2xl bg-cyan-400 py-4 font-bold text-black transition hover:scale-[1.02]">
        INITIATE TIME JUMP → {year}
      </button>
    </div>
  );
}