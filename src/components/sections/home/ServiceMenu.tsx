import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";

const services = [
  {
    number: "01",
    title: "HAND WASH & DRY",
    description:
      "A careful two-bucket hand wash that removes dirt while protecting your paintwork.",
    duration: "45 MIN",
    category: "EXTERIOR",
    banner: "/images/wash.avif",
  },
  {
    number: "02",
    title: "INTERIOR DETAIL",
    description:
      "A complete cabin refresh with deep cleaning, steam treatment and surface conditioning.",
    duration: "2 HOURS",
    category: "INTERIOR",
    banner: "/images/interior.avif",
  },
  {
    number: "03",
    title: "CLAY BAR TREATMENT",
    description:
      "Remove bonded contaminants and restore a smooth, clean surface ready for protection.",
    duration: "1 HOUR",
    category: "DECONTAMINATION",
    banner: "/images/clay.avif",
  },
  {
    number: "04",
    title: "PAINT CORRECTION",
    description:
      "Reduce swirl marks, light scratches and paint imperfections for a refined finish.",
    duration: "1 DAY",
    category: "RESTORATION",
    banner: "/images/paint.avif",
  },
  {
    number: "05",
    title: "CERAMIC COATING",
    description:
      "Long-lasting paint protection with enhanced gloss and exceptional water repellency.",
    duration: "1–2 DAYS",
    category: "PROTECTION",
    banner: "/images/ceramic.avif",
  },
  {
    number: "06",
    title: "WHEEL & CALIPER DETAIL",
    description:
      "Deep cleaning of wheel faces, barrels and calipers to remove stubborn brake dust.",
    duration: "1.5 HOURS",
    category: "EXTERIOR",
    banner: "/images/wheels.avif",
  },
  {
    number: "07",
    title: "HEADLIGHT RESTORATION",
    description:
      "Restore clarity to cloudy headlights and improve the appearance of your vehicle.",
    duration: "1 HOUR",
    category: "RESTORATION",
    banner: "/images/headlight.avif",
  },
  {
    number: "08",
    title: "ENGINE BAY CLEAN",
    description:
      "Careful degreasing and detailing to leave your engine bay clean and refreshed.",
    duration: "1 HOUR",
    category: "DETAILING",
    banner: "/images/engine.avif",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const revealVariants = {
  hidden: {
    opacity: 0,
    y: 40,
    filter: "blur(8px)",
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

export default function ServiceMenu() {
  const sectionRef = useRef<HTMLElement>(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.1,
  });

  return (
    <section
      ref={sectionRef}
      id="service-menu"
      className="relative isolate overflow-hidden bg-[var(--color-background)] px-5 py-24 text-white md:px-10 md:py-32 lg:px-16"
    >
      {/* Background Video */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="h-full w-full object-cover"
        >
          <source src="/videos/banner1.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-black/75" />
      </div>

      <div className="mx-auto max-w-[1240px]">
        {/* Section Heading */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-14 grid grid-cols-1 items-end gap-7 md:grid-cols-[1.5fr_0.8fr] md:gap-12"
        >
          <div>
            <motion.span
              variants={revealVariants}
              className="mb-5 block text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--color-primary)]"
            >
              Service menu
            </motion.span>

            <motion.h2
              variants={revealVariants}
              className="font-display text-5xl font-black uppercase leading-[0.88] tracking-[-0.045em] text-white md:text-6xl lg:text-[82px]"
            >
              Everything
              <br className="hidden sm:block" />
              we do.
            </motion.h2>
          </div>

          <motion.p
            variants={revealVariants}
            className="max-w-[390px] pb-2 text-sm leading-[1.9] text-white/65 md:ml-auto md:text-base"
          >
            Book a single service or bundle them into a package. Times are for
            an average-sized car.
          </motion.p>
        </motion.div>

        {/* Service Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 "
        >
          {services.map((service) => (
            <motion.article
              key={service.number}
              variants={revealVariants}
              whileHover={{
                y: -7,
                transition: { duration: 0.3 },
              }}
              className="group relative flex min-h-[265px] flex-col overflow-hidden rounded-[22px] border border-white/[0.13] bg-white/[0.055] shadow-[0_12px_35px_rgba(0,0,0,0.12)] backdrop-blur-xl transition-colors duration-500 hover:border-[var(--color-primary)]/60 hover:bg-white/[0.09]"
            >
              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Left Side */}
                <div className="p-6 md:p-7">
                  {/* Top Row */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-bold tracking-[0.16em] text-[var(--color-primary)]">
                      {service.number}
                    </span>

                    <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white/55">
                      {service.category}
                    </span>
                  </div>

                  {/* Main Content */}
                  <div className="mt-auto pt-12">
                    <h3 className="font-display text-[25px] font-bold uppercase leading-[0.98] tracking-[-0.025em] text-white md:text-[27px]">
                      {service.title}
                    </h3>

                    <p className="mt-4 min-h-[75px] text-[16px] leading-[1.8] text-white/60">
                      {service.description}
                    </p>
                  </div>

                  {/* Bottom Row */}
                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="font-mono text-[12px] font-bold tracking-[0.14em] text-white/45">
                      {service.duration}
                    </span>

                    <a
                      href="#contact"
                      aria-label={`Book ${service.title}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-black"
                    >
                      <span className="text-lg transition-transform duration-300 group-hover:rotate-45">
                        <ArrowUpRight />
                      </span>
                    </a>
                  </div>
                </div>
                <div className="h-auto w-full">
                  <img
                    src={service.banner}
                    className="w-full h-full object-cover"
                    alt={service.title}
                  />
                </div>
              </div>

              {/* Hover Accent */}
              {/* <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[var(--color-primary)] transition-all duration-500 group-hover:w-full" /> */}
            </motion.article>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-white/15 pt-7 sm:flex-row sm:items-center"
        >
          <p className="text-md text-white/55">
            Not sure what your car needs? We'll help you choose.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-3 rounded-full bg-[var(--color-primary)] px-6 py-3.5 text-md font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--color-primary-hover)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-black" />
            Find your service
          </a>
        </motion.div>
      </div>
    </section>
  );
}
