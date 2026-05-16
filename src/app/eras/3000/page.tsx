import SoundControls from "@/components/SoundControls";

export default function Era3000Page() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black p-10 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.3),transparent_60%)]" />

      <div className="relative z-10">
        <h1 className="text-7xl font-black text-fuchsia-400">
          YEAR 3000
        </h1>

        <p className="mt-6 max-w-2xl text-zinc-400">
          Humanity has evolved into a galactic civilization.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-fuchsia-500/20 bg-fuchsia-500/10 p-6 backdrop-blur-xl">
            Space Gateway
          </div>

          <div className="rounded-3xl border border-fuchsia-500/20 bg-fuchsia-500/10 p-6 backdrop-blur-xl">
            Quantum Portal
          </div>

          <div className="rounded-3xl border border-fuchsia-500/20 bg-fuchsia-500/10 p-6 backdrop-blur-xl">
            AI Civilization
          </div>
        </div>
      </div>

      <SoundControls />
    </main>
  );
}