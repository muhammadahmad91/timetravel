"use client";

import { motion } from "framer-motion";

export default function Portal() {
  return (
    <motion.div
      animate={{
        rotate: 360,
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: "linear",
      }}
      className="portal-glow flex h-64 w-64 items-center justify-center rounded-full border-4 border-cyan-400"
    >
      <div className="h-32 w-32 rounded-full bg-cyan-400 blur-3xl" />
    </motion.div>
  );
}