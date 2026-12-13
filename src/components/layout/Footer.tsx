import { ArrowUpRight, ArrowUp } from 'lucide-react'

const navigationLinks = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Projects', href: '#projects' },
  { label: 'Innovation', href: '#innovation' },
  { label: 'Contact', href: '#contact' },
]

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/Nexgine-Labs',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/SEU_LINK_AQUI',
  },
]

function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#08090D] px-6 py-12 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <a href="#" className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10">
                <span className="bg-gradient-to-br from-fuchsia-400 via-indigo-400 to-cyan-400 bg-clip-text text-xl font-bold text-transparent">
                  N
                </span>
              </div>

              <div>
                <span className="block text-sm font-bold tracking-[0.2em] text-white">
                  NEXGINE LABS
                </span>

                <span className="mt-1 block text-[9px] uppercase tracking-[0.15em] text-gray-500">
                  Software Engineering & AI Solutions
                </span>
              </div>
            </a>

            <p className="mt-6 max-w-sm text-sm leading-7 text-gray-500">
              Engineering intelligent solutions for a connected world.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-300">
              Navigation
            </h3>

            <div className="mt-6 grid grid-cols-2 gap-4">
              {navigationLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="w-fit text-sm text-gray-500 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-300">
              Connect
            </h3>

            <div className="mt-6 flex flex-col gap-4">
              {socialLinks.map((social) => {

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-fit items-center gap-3 text-sm text-gray-500 transition-colors hover:text-white"
                  >

                    {social.label}

                    <ArrowUpRight size={13} />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} Nexgine Labs. All rights reserved.
          </p>

          <a
            href="#"
            aria-label="Back to top"
            className="flex items-center gap-2 text-xs text-gray-500 transition-colors hover:text-white"
          >
            Back to top

            <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer