import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed left-1/2 top-5 z-50 w-[calc(100%-32px)] max-w-[936px] -translate-x-1/2">
      <nav className="relative rounded-4xl md:rounded-full border border-white/15 bg-[#15171b]/85 shadow-[0_8px_35px_rgba(0,0,0,0.3)] backdrop-blur-xl">
        {/* Main Navbar */}
        <div className="flex h-[70px] items-center justify-between gap-4 px-5 md:px-3">
          {/* Logo */}
          <a
            href="/"
            onClick={closeMenu}
            className="shrink-0 pl-4 font-display text-lg font-extrabold uppercase tracking-tight text-white md:text-[22px]"
          >
            DETAILING CAR STUDIO
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-semibold text-white/75 transition-colors duration-300 hover:text-[var(--color-primary)]"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href="#contact"
            className="hidden shrink-0 items-center gap-3 rounded-full bg-[var(--color-primary)] px-6 py-4 text-sm font-bold text-black transition-all duration-300 hover:bg-[var(--color-primary-hover)] hover:shadow-[0_0_25px_rgba(241,90,36,0.25)] lg:flex"
          >
            <span className="h-2 w-2 rounded-full bg-black" />
            Book a bay
          </a>

          {/* Mobile CTA + Menu Toggle */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-[5px] rounded-full border border-white/15 transition hover:bg-white/10"
            >
              <motion.span
                animate={{
                  rotate: menuOpen ? 45 : 0,
                  y: menuOpen ? 3.5 : 0,
                }}
                className="h-[2px] w-4 bg-white"
              />
              <motion.span
                animate={{
                  rotate: menuOpen ? -45 : 0,
                  y: menuOpen ? -3.5 : 0,
                }}
                className="h-[2px] w-4 bg-white"
              />
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{
                duration: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="overflow-hidden lg:hidden"
            >
              <div className="border-t border-white/10 px-6 pb-5 pt-3">
                <div className="mb-5 flex flex-col">
                  {navLinks.map((link, index) => (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      onClick={closeMenu}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: index * 0.05,
                        duration: 0.25,
                      }}
                      className="flex items-center justify-between border-b border-white/10 py-3.5 text-lg font-medium text-white/80 transition-colors hover:text-[var(--color-primary)]"
                    >
                      {link.label}
                      <span className="text-[var(--color-primary)]">↗</span>
                    </motion.a>
                  ))}
                </div>
                <a
                  href="#contact"
                  onClick={closeMenu}
                  className="block w-full rounded-full bg-[var(--color-primary)] px-4 py-3 text-center text-xs font-bold text-black transition hover:bg-[var(--color-primary-hover)] sm:px-5"
                >
                  Book a bay
                </a>

                <p className="mt-5 text-[9px] uppercase tracking-[0.2em] text-white/35">
                  Precision in every detail.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
