import {
  ArrowUpRight,
  MessageCircle,
  CalendarDays,
  Star,
  Repeat2,
  MapPin,
  Wrench,
  Bot,
  Video,
  Bookmark,
} from 'lucide-react'

const featuredFeatures = [
  {
    icon: Repeat2,
    label: 'Service exchange',
  },
  {
    icon: MessageCircle,
    label: 'Real-time chat',
  },
  {
    icon: CalendarDays,
    label: 'Scheduling',
  },
  {
    icon: Star,
    label: 'Reviews and ratings',
  },
]

const featuredTechnologies = [
  'React Native',
  'Expo',
  'Node.js',
  'Express',
  'TypeScript',
  'MySQL / TiDB',
  'Socket.IO',
]

const secondaryProjects = [
  {
    number: '02',
    name: 'AutoHelp',
    category: 'Automotive Services Platform',
    description:
      'A platform designed to connect users with nearby automotive service providers, making it easier to find assistance and request emergency services.',
    features: [
      {
        icon: MapPin,
        label: 'Interactive map',
      },
      {
        icon: Wrench,
        label: 'Service providers',
      },
      {
        icon: MessageCircle,
        label: 'Real-time communication',
      },
    ],
    technologies: ['React', 'Vite', 'Node.js', 'MySQL', 'WebSocket', 'Leaflet'],
    github: 'https://github.com/Filipecezar00/autohelp',
    accent: 'indigo',
  },
  {
    number: '03',
    name: 'BJJ Learning',
    category: 'AI-Assisted Learning Platform',
    description:
      'A learning platform for Brazilian Jiu-Jitsu practitioners, combining organized video content with an AI-powered chatbot to support their studies.',
    features: [
      {
        icon: Video,
        label: 'Organized video lessons',
      },
      {
        icon: Bot,
        label: 'AI chatbot assistant',
      },
      {
        icon: Bookmark,
        label: 'Saved content',
      },
    ],
    technologies: ['React', 'Node.js', 'MongoDB', 'AI Integration'],
    github: 'https://github.com/Filipecezar00/bjj_learning',
    accent: 'cyan',
  },
]

function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-white/5 bg-[#0B0C12] px-6 py-28 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-16 max-w-3xl">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-fuchsia-500 to-cyan-400" />

            <span className="text-xs font-medium uppercase tracking-[0.3em] text-gray-400">
              Selected Projects
            </span>
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Ideas into products.
            <br />

            <span className="bg-gradient-to-r from-fuchsia-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Engineering into reality.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-gray-400">
            Exploring technology through practical projects, combining
            engineering principles with solutions designed to solve
            real-world problems.
          </p>
        </div>

        <article className="grid overflow-hidden rounded-3xl border border-white/10 bg-[#11131A] lg:grid-cols-2">
          <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-14">
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1.5 text-[10px] font-medium uppercase tracking-widest text-indigo-300">
                Featured Project
              </span>

              <span className="text-xs text-gray-500">01 / 03</span>
            </div>

            <h3 className="mt-8 text-4xl font-bold tracking-tight text-white">
              ServiMatch
            </h3>

            <p className="mt-5 text-base leading-8 text-gray-400">
              A service exchange platform that connects people willing to
              exchange their skills and services, creating opportunities
              through collaboration.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {featuredFeatures.map((feature) => {
                const Icon = feature.icon

                return (
                  <div
                    key={feature.label}
                    className="flex items-center gap-3 text-sm text-gray-300"
                  >
                    <Icon size={17} className="shrink-0 text-indigo-400" />
                    <span>{feature.label}</span>
                  </div>
                )
              })}
            </div>

            <div className="mt-10">
              <span className="text-xs font-medium uppercase tracking-widest text-gray-500">
                Technology Stack
              </span>

              <div className="mt-4 flex flex-wrap gap-2">
                {featuredTechnologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-white/5 bg-white/[0.03] px-3 py-1.5 text-xs text-gray-400"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="https://github.com/Filipecezar00/ServiMatch"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#08090D] transition-all duration-300 hover:bg-gray-200"
              >

                View on GitHub

                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>

          <div className="relative flex min-h-[400px] items-center justify-center overflow-hidden border-t border-white/5 bg-[#08090D] p-8 lg:border-l lg:border-t-0">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.12),transparent_65%)]" />

            <div className="relative w-full max-w-md">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-[0.25em] text-gray-500">
                  ServiMatch Platform
                </span>

                <span className="flex items-center gap-2 text-xs text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Connected
                </span>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#11131A] p-5 shadow-2xl shadow-indigo-950/20">
                <div className="flex items-center justify-between border-b border-white/5 pb-5">
                  <div>
                    <p className="text-xs text-gray-500">
                      Platform overview
                    </p>

                    <h4 className="mt-1 text-lg font-semibold text-white">
                      Service Exchange
                    </h4>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                    <Repeat2 size={20} />
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">
                        Exchange proposal
                      </span>

                      <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-[10px] text-emerald-400">
                        Accepted
                      </span>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium text-white">
                          Web Development
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          Service offered
                        </p>
                      </div>

                      <Repeat2
                        className="shrink-0 text-indigo-400"
                        size={20}
                      />

                      <div className="text-right">
                        <p className="text-sm font-medium text-white">
                          Graphic Design
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          Service requested
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                      <MessageCircle className="text-indigo-400" size={19} />

                      <p className="mt-3 text-sm font-medium text-white">
                        Real-time
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        Communication
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                      <CalendarDays className="text-cyan-400" size={19} />

                      <p className="mt-3 text-sm font-medium text-white">
                        Scheduling
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        Exchange management
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-center text-[10px] tracking-wider text-gray-600">
                CONCEPTUAL PROJECT REPRESENTATION
              </p>
            </div>
          </div>
        </article>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {secondaryProjects.map((project) => (
            <article
              key={project.name}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#11131A] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/30 sm:p-10"
            >
              <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-indigo-500/5 blur-3xl transition-all duration-500 group-hover:bg-indigo-500/10" />

              <div className="relative z-10 flex flex-1 flex-col">
                <div className="flex items-center justify-between">
                  <span className="text-xs tracking-widest text-gray-600">
                    {project.number} / 03
                  </span>

                  <ArrowUpRight
                    size={20}
                    className="text-gray-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-indigo-400"
                  />
                </div>

                <span className="mt-8 text-xs font-medium uppercase tracking-widest text-indigo-300">
                  {project.category}
                </span>

                <h3 className="mt-3 text-3xl font-bold tracking-tight text-white">
                  {project.name}
                </h3>

                <p className="mt-5 text-sm leading-7 text-gray-400">
                  {project.description}
                </p>

                <div className="mt-8 space-y-4">
                  {project.features.map((feature) => {
                    const Icon = feature.icon

                    return (
                      <div
                        key={feature.label}
                        className="flex items-center gap-3 text-sm text-gray-300"
                      >
                        <Icon size={17} className="shrink-0 text-indigo-400" />
                        <span>{feature.label}</span>
                      </div>
                    )
                  })}
                </div>

                <div className="mt-8">
                  <span className="text-xs font-medium uppercase tracking-widest text-gray-500">
                    Technology Stack
                  </span>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-white/5 bg-white/[0.03] px-3 py-1.5 text-xs text-gray-400"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-10 border-t border-white/5 pt-6">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 text-sm font-medium text-white transition-colors hover:text-indigo-300"
                  >

                    View on GitHub

                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects