"use client";

import Link from "next/link";
import { motion } from "framer-motion";

type Props = {
  year: string;
  title: string;
  description: string;
  href: string;
  color: string;
};

export default function EraCard({
  year,
  title,
  description,
  href,
  color,
}: Props) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className={`rounded-3xl bg-gradient-to-br ${color} p-[1px]`}
    >
      <div className="rounded-3xl bg-[#050816] p-6">
        <h2 className="text-5xl font-black">{year}</h2>

        <h3 className="mt-4 text-xl font-semibold">{title}</h3>

        <p className="mt-3 text-zinc-400">{description}</p>

        <Link
          href={href}
          className="mt-6 inline-block rounded-full border border-white/20 px-5 py-2 transition hover:bg-white hover:text-black"
        >
          Enter Era
        </Link>
      </div>
    </motion.div>
  );
}