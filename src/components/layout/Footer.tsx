import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const footerLinks = [
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const revealVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  const isInView = useInView(footerRef, {
    once: true,
    amount: 0.15,
  });

  return (
    <footer
      ref={footerRef}
      className="overflow-hidden bg-[#111317] px-5 pb-6 pt-24 text-white md:px-10 md:pt-32 lg:px-16"
    >
      <div className="mx-auto max-w-[1240px]">
        {/* Main Footer Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_0.4fr_1.3fr_0.8fr] md:gap-10 lg:gap-16"
        >
          {/* Column 01 - Booking CTA */}
          <motion.div variants={revealVariants}>
            <span className="mb-6 block text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--color-primary)]">
              Book a Bay
            </span>

            <h2 className="font-display text-5xl font-black uppercase leading-[0.83] tracking-[-0.045em] sm:text-6xl lg:text-[76px]">
              BRING IT IN
              <br />
              DIRTY.
            </h2>

            <p className="mt-8 max-w-[340px] text-sm leading-[1.85] text-white/65 md:text-[16px]">
              Pick a time, drop the keys, grab a coffee. We'll text you when
              it's ready.
            </p>

            <a
              href="#contact"
              className="mt-7 inline-flex min-h-[54px] items-center gap-3 rounded-full bg-[var(--color-primary)] px-7 text-sm font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--color-primary-hover)] hover:shadow-[0_10px_30px_rgba(241,90,36,0.2)]"
            >
              <span className="h-2 w-2 rounded-full bg-black" />
              Book an appointment
            </a>
          </motion.div>

          {/* Column 02 - Explore */}
          <motion.div variants={revealVariants}>
            <span className="mb-6 block text-[11px] font-bold uppercase tracking-[0.18em] text-[#84909d]">
              Explore
            </span>

            <nav className="flex flex-col items-start gap-5">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[15px] text-white/75 transition-colors duration-300 hover:text-[var(--color-primary)]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>

          {/* Column 03 - Visit */}
          <motion.div variants={revealVariants}>
            <span className="mb-6 block text-[11px] font-bold uppercase tracking-[0.18em] text-[#84909d]">
              Visit
            </span>

            <div className="flex flex-col gap-5 text-[15px] text-white/75">
              <p>Tue – Sun · 8:00 – 19:00</p>
              <p>Closed Mondays</p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=4120+N+Scottsdale+Rd+Scottsdale+AZ+85251"
                target="_blank"
                rel="noopener noreferrer"
                className="max-w-[370px] leading-[1.7] transition-colors hover:text-[var(--color-primary)]"
              >
                4120 N Scottsdale Rd, Scottsdale, AZ 85251
              </a>
            </div>
          </motion.div>

          {/* Column 04 - Contact */}
          <motion.div variants={revealVariants}>
            <span className="mb-6 block text-[11px] font-bold uppercase tracking-[0.18em] text-[#84909d]">
              Contact
            </span>

            <div className="flex flex-col gap-5 text-[15px] text-white/75">
              <a
                href="tel:+14805550142"
                className="transition-colors hover:text-[var(--color-primary)]"
              >
                (480) 555-0142
              </a>

              <a
                href="mailto:hello@detailingcarstudio.com"
                className="break-words transition-colors hover:text-[var(--color-primary)]"
              >
                hello@detailingcarstudio.com
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Oversized Brand Wordmark */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 1,
            delay: 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-24 overflow-hidden md:mt-28 lg:mt-24"
        >
          <h2 className="font-display whitespace-nowrap text-center text-[clamp(3rem,11.2vw,9.5rem)] font-black uppercase leading-[0.85] tracking-[-0.055em] text-[#303640]">
            DETAILING CAR STUDIO
          </h2>
        </motion.div>

        {/* Bottom Copyright Bar */}
        <div className="mt-7 flex flex-col gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.15em] text-[#84909d]">
            © {new Date().getFullYear()} Detailing Car Studio
          </span>

          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.15em] text-[#84909d]">
            Studio-grade car care
          </span>
        </div>
      </div>
    </footer>
  );
}
