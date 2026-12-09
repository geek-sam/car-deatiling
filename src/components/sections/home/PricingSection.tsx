import { motion, useInView } from "framer-motion";
import { useRef } from "react";

// make the price pound sign
const packages = [
  {
    number: "01",
    name: "RINSE",
    price: "£39",
    priceNote: "from, per visit",
    description:
      "A careful hand wash for cars that just need their shine back.",
    features: [
      "Snow-foam pre-soak",
      "Two-bucket hand wash",
      "Forced-air dry",
      "Tire dressing",
    ],
    button: "Book Rinse",
    featured: false,
  },
  {
    number: "02",
    name: "RESTORE",
    price: "£149",
    priceNote: "from, per visit",
    description:
      "Our most booked package. Clean inside and out, sealed for months.",
    features: [
      "Everything in Rinse",
      "Clay decontamination",
      "Interior steam clean",
      "3-month paint sealant",
    ],
    button: "Book Restore",
    featured: true,
  },
  {
    number: "03",
    name: "SHOWROOM",
    price: "£590",
    priceNote: "from, full day",
    description:
      "Paint correction and ceramic armor for a finish that looks new.",
    features: [
      "Everything in Restore",
      "Single-stage paint correction",
      "Ceramic armor coat",
      "Wheel & caliper detail",
    ],
    button: "Book Showroom",
    featured: false,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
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

export default function PricingSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.15,
  });

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="bg-[#e4e7eb] px-5 py-24 text-[#111317] md:px-10 md:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-[1180px]">
        {/* Section Heading */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-14 grid grid-cols-1 items-end gap-6 md:grid-cols-2 md:gap-12"
        >
          <div>
            <motion.span
              variants={revealVariants}
              className="mb-5 block text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--color-primary)]"
            >
              Packages
            </motion.span>

            <motion.h2
              variants={revealVariants}
              className="font-display text-5xl font-black uppercase leading-[0.9] tracking-[-0.045em] md:text-6xl lg:text-[76px]"
            >
              PICK YOUR FINISH.
            </motion.h2>
          </div>

          <motion.p
            variants={revealVariants}
            className="max-w-[370px] pb-1 text-sm leading-[1.85] text-[#687078] md:ml-auto md:text-[16px]"
          >
            Every package starts with a hand wash. The difference is how far we
            take it from there.
          </motion.p>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {packages.map((pkg) => (
            <motion.article
              key={pkg.number}
              variants={revealVariants}
              whileHover={{
                y: -7,
                transition: { duration: 0.3 },
              }}
              className={`
                relative flex flex-col rounded-[25px] border
                p-7 md:p-8
                ${
                  pkg.featured
                    ? "border-white/10 bg-[#111317] text-white shadow-[0_25px_50px_rgba(0,0,0,0.15)]"
                    : "border-white/80 bg-white/65 text-[#111317] shadow-[0_15px_35px_rgba(0,0,0,0.035)]"
                }
              `}
            >
              {/* Card Header */}
              <div className="flex min-h-[34px] items-center justify-between gap-2">
                <span
                  className={`font-mono text-xs font-bold tracking-[0.15em] ${
                    pkg.featured
                      ? "text-[var(--color-primary)]"
                      : "text-[var(--color-primary)]"
                  }`}
                >
                  {pkg.number} — {pkg.name}
                </span>

                {pkg.featured && (
                  <span className="rounded-full bg-[var(--color-primary)] px-3 py-2 text-[9px] font-bold uppercase tracking-[0.12em] text-black">
                    Most Booked
                  </span>
                )}
              </div>

              {/* Price */}
              <div className="mt-7 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-display text-[76px] font-black leading-none tracking-[-0.055em] md:text-[84px]">
                  {pkg.price}
                </span>

                <span
                  className={`text-[14px] ${
                    pkg.featured ? "text-white/55" : "text-[#687078]"
                  }`}
                >
                  {pkg.priceNote}
                </span>
              </div>

              {/* Description */}
              <p
                className={`mt-7 min-h-[58px] text-[14px] leading-[1.8] ${
                  pkg.featured ? "text-white/65" : "text-[#687078]"
                }`}
              >
                {pkg.description}
              </p>

              {/* Divider */}
              <div
                className={`my-6 h-px w-full ${
                  pkg.featured ? "bg-white/10" : "bg-black/10"
                }`}
              />

              {/* Features */}
              <ul className="flex-1 space-y-4">
                {pkg.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-[14px]"
                  >
                    <span className="mt-[7px] h-[7px] w-[7px] shrink-0 rounded-full bg-[var(--color-primary)]" />

                    <span
                      className={
                        pkg.featured ? "text-white/90" : "text-[#202226]"
                      }
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={`#contact`}
                className={`
                  mt-8 flex min-h-[52px] items-center justify-center gap-3
                  rounded-full px-5 text-[14px] font-bold
                  transition-all duration-300
                  ${
                    pkg.featured
                      ? "bg-[var(--color-primary)] text-black hover:bg-[var(--color-primary-hover)]"
                      : "bg-[#111317] text-white hover:bg-[var(--color-primary)] hover:text-black"
                  }
                `}
              >
                <span className="h-[7px] w-[7px] rounded-full bg-[var(--color-primary)]" />
                {pkg.button}
              </a>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
