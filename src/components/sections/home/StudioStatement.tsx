import { motion, useInView, type Variants } from "framer-motion";

import { useRef } from "react";

const headlineLines = [
  { text: "MUD IS", color: "dark" },
  { text: "TEMPORARY.", color: "dark" },
  { text: "SHINE IS A", color: "accent" },
  { text: "DECISION.", color: "accent" },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.15,
    },
  },
};

const lineVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 65,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const contentVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.35,
    },
  },
};

export default function StudioStatement() {
  const sectionRef = useRef<HTMLElement>(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.35,
  });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#e4e7eb] px-6 py-28 text-[var(--color-background)] md:px-12 md:py-40 lg:px-[13.8%] lg:py-48"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-14 lg:grid-cols-[1.5fr_0.75fr] lg:gap-20">
        {/* Left: Main Headline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="overflow-hidden"
        >
          <h2 className="font-display flex flex-col text-[clamp(3.5rem,8vw,6rem)] font-black uppercase leading-[0.90] tracking-[-0.015em]">
            {headlineLines.map((line, index) => (
              <span
                key={index}
                className={`block overflow-hidden ${
                  line.color === "accent"
                    ? "text-[var(--color-primary)]"
                    : "text-[var(--color-statement-text)]"
                }`}
              >
                <motion.span
                  variants={lineVariants}
                  className="block origin-bottom"
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h2>
        </motion.div>

        {/* Right: Supporting Content */}
        <motion.div
          variants={contentVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-[390px] lg:ml-auto"
        >
          <span className="mb-5 block text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--color-primary)]">
            The Studio Standard
          </span>

          <p className="text-base leading-[1.85] text-[#687078] md:text-[17px]">
            Every car is treated like it’s headed for a photo shoot: lit from
            above, inspected panel by panel, and finished by hand. No brushes.
            No shortcuts. No swirl marks.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
