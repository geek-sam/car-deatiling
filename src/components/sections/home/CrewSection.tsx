import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const crew = [
  {
    role: "HEAD DETAILER",
    name: "MARCO REYES",
    description: "Twelve years in, still checks every panel twice.",
    image: "/images/crew-marco.png",
  },
  {
    role: "PAINT CORRECTION",
    name: "JONAH PIKE",
    description: "Turns swirl marks into a mirror, one pass at a time.",
    image: "/images/crew-jonah.png",
  },
  {
    role: "CERAMIC SPECIALIST",
    name: "THEO LANG",
    description: "Runs the infrared bay and every coating we lay down.",
    image: "/images/crew-theo.png",
  },
  {
    role: "INTERIOR LEAD",
    name: "SAM OKAFOR",
    description: "Steam, leather and glass. The cabin is Sam's.",
    image: "/images/crew-sam.png",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.15,
    },
  },
};

const headerVariants = {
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
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 55,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function CrewSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.15,
  });

  return (
    <section
      ref={sectionRef}
      id="team"
      className="bg-[#e4e7eb] px-5 py-24 text-[#111317] md:px-10 md:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-[1240px]">
        {/* Section Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-14 grid grid-cols-1 items-end gap-7 md:grid-cols-[1.7fr_0.8fr] md:gap-12 lg:mb-16"
        >
          <div>
            <motion.span
              variants={headerVariants}
              className="mb-5 block text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--color-primary)]"
            >
              The Crew
            </motion.span>

            <motion.h2
              variants={headerVariants}
              className="font-display text-5xl font-black uppercase leading-[0.9] tracking-[-0.045em] md:text-6xl lg:text-[76px]"
            >
              HANDS YOU CAN TRUST.
            </motion.h2>
          </div>

          <motion.p
            variants={headerVariants}
            className="max-w-[360px] pb-1 text-sm leading-[1.85] text-[#687078] md:ml-auto md:text-[16px]"
          >
            A small team of trained detailers. The same people look after your
            car every visit.
          </motion.p>
        </motion.div>

        {/* Crew Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6"
        >
          {crew.map((member, index) => (
            <motion.article
              key={member.name}
              variants={cardVariants}
              className="group min-w-0"
            >
              {/* Image */}
              <div className="relative aspect-[0.88/1] overflow-hidden rounded-[20px] bg-[#c5c8cc]">
                <motion.img
                  src={member.image}
                  alt={`${member.name} - ${member.role}`}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale transition-all duration-700 ease-out group-hover:scale-[1.045] group-hover:grayscale-0"
                />

                {/* Image overlay */}
                <div className="pointer-events-none absolute inset-0 bg-black/5 transition-colors duration-500 group-hover:bg-transparent" />

                {/* Image number */}
                <span className="absolute bottom-4 right-4 font-mono text-[10px] font-bold tracking-widest text-white/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  0{index + 1} / 04
                </span>
              </div>

              {/* Profile Details */}
              <div className="mt-5">
                <span className="block text-[11px] font-bold uppercase tracking-[0.17em] text-[var(--color-primary)]">
                  {member.role}
                </span>

                <h3 className="font-display mt-2 text-[27px] font-black uppercase leading-none tracking-[-0.025em] text-[#111317] md:text-[29px]">
                  {member.name}
                </h3>

                <p className="mt-3 max-w-[290px] text-[14px] leading-[1.8] text-[#687078]">
                  {member.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
