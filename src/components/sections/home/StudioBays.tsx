import { motion, useInView } from "framer-motion";
import type { Variants } from "framer-motion";
import { useRef } from "react";

const bays = [
  {
    number: "01",
    title: "EXTERIOR RESTORE",
    description:
      "Snow-foam pre-soak, two-bucket hand wash, iron fallout removal, and a forced-air dry that leaves nothing behind.",
    tags: ["FOAM", "CLAY", "AIR DRY"],
    className: "bay-exterior",
  },
  {
    number: "02",
    title: "CERAMIC ARMOR",
    description:
      "A layered ceramic coat cured under infrared light. Water beads, mud slides off, gloss stays.",
    tags: ["INFRARED CURE", "HYDROPHOBIC"],
    className: "bay-ceramic",
  },
  {
    number: "03",
    title: "INTERIOR RESET",
    description:
      "Steam-cleaned seats, conditioned leather, and glass finished streak-free.",
    tags: ["STEAM", "LEATHER"],
    className: "bay-interior",
  },
  {
    number: "04",
    title: "WHEELS & CALIPERS",
    description:
      "Barrels, faces, and calipers degreased by hand, then sealed against brake dust.",
    tags: ["DEGREASE", "SEAL"],
    className: "bay-wheels",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 45,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function StudioBays() {
  const sectionRef = useRef<HTMLElement>(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.15,
  });

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative isolate overflow-hidden bg-[var(--color-background)] px-5 py-24 md:px-10 md:py-32 lg:px-16"
    >
      {/* Background Video */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          draggable={false}
          preload="metadata"
          aria-hidden="true"
          className="h-full w-full object-cover"
        >
          <source src="/videos/banner.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Background overlays */}
      <div className="absolute inset-0 -z-10 bg-black/25 backdrop-blur-xl" />

      {/* <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/35 via-transparent to-black/60" /> */}

      {/* Content */}
      <div className="mx-auto max-w-[1080px]">
        {/* Section Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-14 grid grid-cols-1 items-end gap-8 md:grid-cols-2 md:gap-16"
        >
          {/* Heading */}
          <motion.div variants={itemVariants}>
            <span className="mb-5 block text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--color-primary)]">
              Studio Bays
            </span>

            <h2 className="font-display max-w-[520px] text-5xl font-black uppercase leading-[0.88] tracking-[-0.045em] text-white md:text-6xl lg:text-[76px]">
              FOUR BAYS. ONE
              <br />
              STANDARD.
            </h2>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="max-w-[340px] pb-1 text-sm leading-[1.8] text-white/70 md:ml-auto md:text-[15px]"
          >
            Each bay is set up for one job and one job only, so nothing gets
            rushed and nothing gets skipped.
          </motion.p>
        </motion.div>

        {/* Asymmetric Bay Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {bays.map((bay) => (
            <motion.article
              key={bay.number}
              variants={itemVariants}
              whileHover={{
                y: -5,
                borderColor: "rgba(255,255,255,0.32)",
                transition: { duration: 0.3 },
              }}
              className={`
                ${bay.className}
                group relative flex min-h-[290px] flex-col
                justify-between overflow-hidden rounded-[22px]
                border border-white/15 bg-black/30 p-6
                backdrop-blur-xl transition-colors duration-500
                md:p-7
              `}
            >
              {/* Card Header */}
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[var(--color-primary)]">
                  BAY {bay.number}
                </span>

                <span className="h-2 w-2 rounded-full bg-[var(--color-primary)] shadow-[0_0_12px_var(--color-primary)] transition-transform duration-300 group-hover:scale-150" />
              </div>

              <div>
                {/* Ceramic Armor Graphic */}
                {bay.number === "02" && (
                  <div className="mt-12">
                    <span className="font-display block text-[clamp(4rem,7vw,6.5rem)] font-black uppercase leading-[0.8] tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_var(--color-primary)]">
                      GLOSS
                    </span>
                  </div>
                )}

                {/* Card Content */}
                <div className={bay.number === "02" ? "mt-5" : "mt-12"}>
                  <h3 className="font-display text-[24px] font-bold uppercase leading-tight tracking-tight text-white md:text-[27px]">
                    {bay.title}
                  </h3>

                  <p className="mt-3 max-w-[390px] text-[13px] leading-[1.85] text-white/70 md:text-[14px]">
                    {bay.description}
                  </p>

                  {/* Service Tags */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {bay.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/20 px-3 py-1.5 text-[9px] font-bold tracking-[0.12em] text-white/85 transition-colors duration-300 "
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Hover Accent */}
              {/* <div className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 bg-[var(--color-primary)] transition-all duration-500 group-hover:w-full" /> */}
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
