"use client";

import { motion } from "framer-motion";

export default function HologramUI() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-cyan-400/30 bg-cyan-400/10 p-8 backdrop-blur-xl">
      <motion.div
        animate={{
          opacity: [0.3, 1, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
        className="absolute inset-0 bg-cyan-400/10"
      />

      <h2 className="relative text-3xl font-bold text-cyan-300">
        AI CORE SYSTEM
      </h2>

      <div className="relative mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-cyan-400/20 bg-black/20 p-5">
          <p className="text-sm text-zinc-400">
            Neural Activity
          </p>

          <h3 className="mt-2 text-2xl font-bold text-cyan-300">
            98%
          </h3>
        </div>

        <div className="rounded-2xl border border-cyan-400/20 bg-black/20 p-5">
          <p className="text-sm text-zinc-400">
            Quantum Sync
          </p>

          <h3 className="mt-2 text-2xl font-bold text-cyan-300">
            Stable
          </h3>
        </div>

        <div className="rounded-2xl border border-cyan-400/20 bg-black/20 p-5">
          <p className="text-sm text-zinc-400">
            Timeline Access
          </p>

          <h3 className="mt-2 text-2xl font-bold text-cyan-300">
            Granted
          </h3>
        </div>
      </div>
    </div>
  );
}