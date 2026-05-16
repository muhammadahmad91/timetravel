"use client";

import { eras } from "@/data/eras";

export default function YearSelector() {
  return (
    <div className="mt-10 flex flex-wrap justify-center gap-4">
      {eras.map((era) => (
        <button
          key={era.year}
          className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-6 py-2 transition hover:bg-cyan-400 hover:text-black"
        >
          {era.year}
        </button>
      ))}
    </div>
  );
}