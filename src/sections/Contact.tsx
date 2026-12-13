import { ArrowUpRight, Mail } from 'lucide-react'

const contactEmail = 'nexginelabs@gmail.com'

const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/Nexgine-Labs',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/company/nexgine-labs/about/?viewAsMember=true',
  },
]

function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/5 bg-[#0B0C12] px-6 py-28 lg:px-8"
    >
      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-fuchsia-500/5 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-indigo-500/5 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl">
        <div className="rounded-3xl border border-white/10 bg-[#11131A] px-8 py-16 text-center sm:px-14 sm:py-20">
          <div className="mb-8 flex justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-400">
              <Mail size={26} />
            </div>
          </div>

          <span className="text-xs font-medium uppercase tracking-[0.3em] text-gray-400">
            Get in Touch
          </span>

          <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Have an idea?
            <br />

            <span className="bg-gradient-to-r from-fuchsia-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Let's build something meaningful.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400">
            We are open to conversations, collaborations, and opportunities
            involving software engineering and intelligent solutions.
          </p>

          <div className="mt-10">
            <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${contactEmail}&su=Contact%20-%20Nexgine%20Labs`}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#08090D] transition-all duration-300 hover:bg-gray-200"
            >
              Start a Conversation

              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-6 border-t border-white/5 pt-8">
            {socialLinks.map((social) => {

              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white"
                >

                  {social.name}

                  <ArrowUpRight size={13} />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact