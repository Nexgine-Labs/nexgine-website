import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import nexgineLogo from '../../assets/images/nexgine-logo.png'

const navigationLinks = [
  { label: 'Projects', href: '#projects' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-[#08090D]/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">

        <a href="#" className="flex items-center gap-3">
           <img
           src={nexgineLogo}
           alt="Nexgine Labs"
           className="h-10 w-auto object-contain"
           />

          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-[0.2em] text-white">
              NEXGINE
            </span>
            <span className="text-[10px] tracking-[0.35em] text-gray-400">
              LABS
            </span>
          </div>
        </a>

        <div className="hidden items-center gap-10 md:flex">
          {navigationLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-gray-400 transition-colors duration-300 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm text-white transition-all duration-300 hover:border-indigo-400 hover:bg-indigo-500/10 md:flex"
        >
          Let's Talk
          <ArrowUpRight size={16} />
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-white md:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-white/5 bg-[#08090D] px-6 py-6 md:hidden">
          <div className="flex flex-col gap-6">
            {navigationLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm text-gray-300 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 text-sm text-indigo-400"
            >
              Let's Talk
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar