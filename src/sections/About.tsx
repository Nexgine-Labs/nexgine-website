import { Code2, BrainCircuit, Lightbulb } from 'lucide-react'

const principles = [
{
icon: Code2,
number: '01',
title: 'Engineering',
description:
'Building reliable digital products through modern software engineering, thoughtful architecture, and scalable solutions.',
},
{
icon: BrainCircuit,
number: '02',
title: 'Intelligence',
description:
'Exploring the potential of artificial intelligence to create smarter applications and meaningful experiences.',
},
{
icon: Lightbulb,
number: '03',
title: 'Innovation',
description:
'Experimenting with emerging technologies and transforming ideas into practical solutions.',
},
]

function About() {
return (
<section    id="about"    className="relative border-t border-white/5 bg-[#0B0C12] px-6 py-28 lg\:px-8"  >
<div className="mx-auto grid max-w-7xl gap-16 lg\:grid-cols-2 lg\:gap-24">

    <div>
      <div className="mb-6 flex items-center gap-3">
        <span className="h-px w-8 bg-gradient-to-r from-fuchsia-500 to-cyan-400" />

        <span className="text-xs font-medium uppercase tracking-[0.3em] text-gray-400">
          About Nexgine
        </span>
      </div>

      <h2 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
        Technology is more than code.
        <br />

        <span className="bg-gradient-to-r from-fuchsia-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
          It's about engineering what's next.
        </span>
      </h2>

      <div className="mt-8 max-w-xl space-y-5 text-base leading-8 text-gray-400">
        <p>
          Nexgine Labs is a technology company focused on software
          engineering and intelligent solutions.
        </p>

        <p>
          We believe meaningful innovation comes from combining
          engineering fundamentals, continuous learning, and the
          thoughtful application of emerging technologies.
        </p>

        <p>
          Our goal is to turn ideas into digital products that solve
          real problems and create new possibilities.
        </p>
      </div>
    </div>

    <div className="flex flex-col gap-4">
      {principles.map((principle) => {
        const Icon = principle.icon

        return (
          <article
            key={principle.number}
            className="group rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-all duration-300 hover:border-indigo-500/30 hover:bg-white/[0.04] sm:p-8"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-400">
                <Icon size={23} />
              </div>

              <span className="text-xs tracking-widest text-gray-600">
                {principle.number}
              </span>
            </div>

            <h3 className="mt-6 text-xl font-semibold text-white">
              {principle.title}
            </h3>

            <p className="mt-3 max-w-md text-sm leading-7 text-gray-400">
              {principle.description}
            </p>
          </article>
        )
      })}
    </div>

  </div>
</section>

)
}

export default About
