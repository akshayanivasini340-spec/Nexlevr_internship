export default function Home() {
  return (
    <main className="min-h-screen bg-[#090b0d] text-white overflow-hidden">
      <header className="flex items-center justify-between px-6 md:px-16 py-7 border-b border-white/10">
        <a href="#" className="text-2xl font-black tracking-[0.3em]">
          NEXLEVR<span className="text-lime-400">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-10 text-sm text-gray-300">
          <a href="#services" className="hover:text-lime-400">Products</a>
          <a href="#services" className="hover:text-lime-400">Brands</a>
          <a href="#services" className="hover:text-lime-400">Learning</a>
        </nav>

        <a href="#services" className="rounded-full border border-white/30 px-6 py-3 text-sm hover:bg-lime-400 hover:text-black hover:border-lime-400 transition">
          Let&apos;s Talk ↗
        </a>
      </header>

      <section className="relative min-h-[82vh] flex items-center px-6 md:px-16 py-20">
        <div className="absolute top-20 right-10 w-72 h-72 bg-lime-400/10 blur-[120px] rounded-full" />

        <div className="relative z-10 max-w-5xl">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/15 px-4 py-2 mb-10">
            <span className="w-2 h-2 bg-lime-400 rounded-full animate-pulse" />
            <span className="text-xs tracking-[0.2em] uppercase text-gray-300">
              Products · Brands · Learning
            </span>
          </div>

          <p className="text-lime-400 uppercase tracking-[0.35em] text-sm font-semibold mb-6">
            What we do
          </p>

          <h1 className="text-5xl sm:text-6xl md:text-8xl font-semibold leading-[1.05] tracking-tight">
            We turn AI into
            <br />
            <span className="text-lime-400">business</span> advantage.
          </h1>

          <p className="mt-8 max-w-2xl text-gray-400 text-base md:text-xl leading-relaxed">
            We build intelligent products, automate complex operations, and
            engineer AI-powered systems that help ambitious businesses unlock
            efficiency, accelerate growth, and stay ahead.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a href="#services" className="bg-lime-400 text-black rounded-full px-8 py-4 font-semibold text-center hover:bg-lime-300 transition">
              Explore what we do ↗
            </a>
            <a href="#services" className="border border-white/25 rounded-full px-8 py-4 text-center hover:bg-white/10 transition">
              Discover our approach →
            </a>
          </div>

          <div className="mt-20 pt-8 border-t border-white/10 flex flex-wrap gap-8 md:gap-16 text-sm text-gray-500">
            <span>AI STRATEGY</span>
            <span>INTELLIGENT SYSTEMS</span>
            <span>BUSINESS INNOVATION</span>
            <span>AI-POWERED GROWTH</span>
          </div>
        </div>
      </section>

      <footer className="px-6 md:px-16 py-8 flex justify-between items-center text-sm text-gray-500">
        <span>Remote-first · Worldwide</span>
        <a href="#" className="hover:text-lime-400">Back to top ↑</a>
      </footer>
    </main>
  );
}




