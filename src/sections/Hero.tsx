import { ArrowRight, ArrowUpRight } from 'lucide-react'

function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden px-6 lg:px-8">

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-[-10%] top-[10%] h-[500px] w-[500px] rounded-full bg-indigo-600/10 blur-[140px]" />

        <div className="absolute bottom-[-15%] left-[10%] h-[400px] w-[400px] rounded-full bg-fuchsia-600/10 blur-[140px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl py-24">

        <div className="mb-8 flex items-center gap-3">
          <span className="h-px w-8 bg-gradient-to-r from-fuchsia-500 to-cyan-400" />

          <span className="text-xs font-medium uppercase tracking-[0.3em] text-gray-400">
            Independent Technology Company
          </span>
        </div>

        <h1 className="max-w-5xl text-5xl font-bold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-8xl">
          Engineering Intelligence.
          <br />

          <span className="bg-gradient-to-r from-fuchsia-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            Building the Future.
          </span>
        </h1>

        <p className="mt-8 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
          We engineer digital products and intelligent solutions through
          software engineering, modern architecture, and applied artificial
          intelligence.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">

          <a
            href="#projects"
            className="group flex items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#08090D] transition-all duration-300 hover:bg-gray-200"
          >
            Explore Our Projects

            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>

          <a
            href="#contact"
            className="flex items-center justify-center gap-3 rounded-full border border-white/15 px-7 py-4 text-sm font-medium text-white transition-all duration-300 hover:border-indigo-400 hover:bg-indigo-500/10"
          >
            Get in Touch

            <ArrowUpRight size={18} />
          </a>

        </div>

        <div className="mt-24 flex items-center gap-4">
          <div className="h-px w-12 bg-white/20" />

          <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500">
            Engineering Beyond Boundaries
          </span>
        </div>

      </div>
    </section>
  )
}

export default Hero