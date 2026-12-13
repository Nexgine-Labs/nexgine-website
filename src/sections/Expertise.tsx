import {
  Code2,
  BrainCircuit,
  Network,
  Workflow,
  ArrowUpRight,
} from 'lucide-react'

const expertiseAreas = [
  {
    number: '01',
    icon: Code2,
    title: 'Full Stack Engineering',
    description:
      'Engineering complete digital products, from intuitive user interfaces to robust backend systems and API integrations.',
    technologies: ['React', 'Node.js', 'TypeScript', 'APIs'],
  },
  {
    number: '02',
    icon: BrainCircuit,
    title: 'AI Engineering',
    description:
      'Exploring and building intelligent applications through LLM integration, AI-powered workflows, and applied machine learning.',
    technologies: ['LLMs', 'AI Agents', 'RAG', 'AI Integration'],
  },
  {
    number: '03',
    icon: Network,
    title: 'Software Architecture',
    description:
      'Designing maintainable, reliable, and scalable software systems through thoughtful architecture and engineering practices.',
    technologies: ['System Design', 'REST APIs', 'Databases', 'Cloud'],
  },
  {
    number: '04',
    icon: Workflow,
    title: 'Intelligent Systems',
    description:
      'Connecting technologies, automating processes, and creating integrated solutions that make digital experiences smarter.',
    technologies: ['Automation', 'Integrations', 'Real-time Systems', 'Data'],
  },
]

function Expertise() {
  return (
    <section
      id="expertise"
      className="border-t border-white/5 bg-[#08090D] px-6 py-28 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-16 max-w-3xl">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-fuchsia-500 to-cyan-400" />

            <span className="text-xs font-medium uppercase tracking-[0.3em] text-gray-400">
              What We Do
            </span>
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Engineering capabilities.
            <br />

            <span className="bg-gradient-to-r from-fuchsia-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Intelligent possibilities.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-gray-400">
            We combine software engineering fundamentals with emerging
            technologies to design and build solutions for a connected world.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {expertiseAreas.map((area) => {
            const Icon = area.icon

            return (
              <article
                key={area.number}
                className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#11131A] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/30"
              >
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-indigo-500/5 blur-3xl transition-all duration-500 group-hover:bg-indigo-500/10" />

                <div className="relative z-10">

                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-400">
                      <Icon size={23} />
                    </div>

                    <span className="text-xs tracking-widest text-gray-600">
                      {area.number}
                    </span>
                  </div>

                  <div className="mt-8 flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-white sm:text-2xl">
                      {area.title}
                    </h3>

                    <ArrowUpRight
                      size={20}
                      className="text-gray-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-indigo-400"
                    />
                  </div>

                  <p className="mt-4 max-w-lg text-sm leading-7 text-gray-400">
                    {area.description}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {area.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-white/5 bg-white/[0.03] px-3 py-1.5 text-xs text-gray-400"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                </div>
              </article>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default Expertise