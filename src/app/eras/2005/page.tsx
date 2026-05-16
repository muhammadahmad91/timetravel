export default function Era2005Page() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-500 to-cyan-300 p-10 text-white">
      <div className="mx-auto max-w-5xl rounded-3xl border border-white/30 bg-white/10 p-10 backdrop-blur-xl">
        <h1 className="text-6xl font-black">
          2005 INTERNET
        </h1>

        <p className="mt-6 text-lg">
          Windows XP inspired digital experience.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-white/20 p-6">
            My Computer
          </div>

          <div className="rounded-2xl bg-white/20 p-6">
            Internet Explorer
          </div>

          <div className="rounded-2xl bg-white/20 p-6">
            Media Player
          </div>
        </div>
      </div>
    </main>
  );
}