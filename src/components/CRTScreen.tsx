export default function CRTScreen() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-green-500 bg-black p-8 text-green-400 shadow-[0_0_40px_rgba(0,255,0,0.2)]">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100%_4px]" />

      <h1 className="text-4xl font-bold">
        RETRO TERMINAL
      </h1>

      <div className="mt-8 space-y-3 font-mono text-sm">
        <p>&gt; Booting timeline engine...</p>
        <p>&gt; Connecting to temporal server...</p>
        <p>&gt; Access granted</p>
        <p>&gt; Welcome traveler</p>
      </div>
    </div>
  );
}