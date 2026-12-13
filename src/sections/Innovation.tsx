import {
  BrainCircuit,
  Workflow,
  Database,
  ArrowUpRight,
} from 'lucide-react'

const researchAreas = [
  {
    number: '01',
    icon: BrainCircuit,
    title: 'LLM Applications',
    description:
      'Exploring how large language models can be integrated into applications to create more intuitive and intelligent digital experiences.',
    tags: ['LLMs', 'Prompt Engineering', 'AI Integration'],
  },
  {
    number: '02',
    icon: Workflow,
    title: 'AI Agents & Automation',
    description:
      'Investigating intelligent agents and automated workflows to connect systems, simplify processes, and improve how software operates.',
    tags: ['AI Agents', 'Workflows', 'Automation'],
  },
  {
    number: '03',
    icon: Database,
    title: 'Knowledge Systems',
    description:
      'Exploring ways to organize, retrieve, and contextualize information to make AI-powered applications more useful and reliable.',
    tags: ['RAG', 'Vector Databases', 'Knowledge Retrieval'],
  },
]

function Innovation() {
  return (
    <section
      id="innovation"
      className="relative overflow-hidden border-t border-white/5 bg-[#08090D] px-6 py-28 lg:px-8"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-indigo-500/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-16 max-w-3xl">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-fuchsia-500 to-cyan-400" />

            <span className="text-xs font-medium uppercase tracking-[0.3em] text-gray-400">
              Research & Innovation
            </span>
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Exploring intelligence.
            <br />

            <span className="bg-gradient-to-r from-fuchsia-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Engineering possibilities.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-gray-400">
            We explore emerging technologies and new approaches to software
            engineering, with a growing focus on intelligent applications
            and AI-driven systems.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {researchAreas.map((area) => {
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

                  <h3 className="mt-8 text-xl font-semibold text-white">
                    {area.title}
                  </h3>

                  <p className="mt-4 min-h-28 text-sm leading-7 text-gray-400">
                    {area.description}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {area.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/5 bg-white/[0.03] px-3 py-1.5 text-xs text-gray-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-white/5 pt-5">
                    <span className="text-xs uppercase tracking-widest text-gray-500">
                      Area of exploration
                    </span>

                    <ArrowUpRight
                      size={18}
                      className="text-gray-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-indigo-400"
                    />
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

export default Innovation