import Portal from "@/components/Portal";
import EraCard from "@/components/EraCard";
import Timeline from "@/components/Timeline";
import YearSelector from "@/components/YearSelector";
import { eras } from "@/data/eras";

export default function HomePage() {
  return (
    <main className="grid-bg min-h-screen overflow-hidden px-6">
      <section className="flex min-h-screen flex-col items-center justify-center text-center">
        <Portal />

        <h1 className="mt-10 text-6xl font-black tracking-[10px] md:text-8xl">
          TIME PORTAL
        </h1>

        <p className="mt-6 max-w-2xl text-zinc-400">
          Travel across different timelines and explore futuristic realities.
        </p>

        <YearSelector />

        <Timeline />
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 pb-24 md:grid-cols-2 xl:grid-cols-4">
        {eras.map((era) => (
          <EraCard key={era.year} {...era} />
        ))}
      </section>
    </main>
  );
}