import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const products = [
  {
    bay: "BAY 01 · WASH",
    name: "PH-NEUTRAL SNOW FOAM",
    description: "Clings, lifts grit and rinses clean without stripping wax.",
    image: "/images/product-snow-foam.webp",
    tags: ["PH 7", "WAX-SAFE"],
  },
  {
    bay: "BAY 01 · WASH",
    name: "IRON & TAR REMOVER",
    description:
      "Dissolves brake dust and fallout before the clay bar touches paint.",
    image: "/images/product-iron-remover.avif",
    tags: ["ACID-FREE", "COLOR-CHANGE"],
  },
  {
    bay: "BAY 02 · PROTECT",
    name: "CERAMIC COATING",
    description:
      "A layered SiO₂ coat cured under infrared for deep, lasting gloss.",
    image: "/images/product-ceramic.avif",
    tags: ["INFRARED CURE", "HYDROPHOBIC"],
  },
  {
    bay: "BAY 03 · INTERIOR",
    name: "LEATHER & TRIM CARE",
    description:
      "Cleans and conditions with a natural matte finish, never greasy.",
    image: "/images/product-leather.avif",
    tags: ["UV BLOCK", "MATTE"],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const revealVariants = {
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
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function ProductsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.15,
  });

  return (
    <section
      ref={sectionRef}
      id="products"
      className="relative overflow-hidden bg-[#2b3035] px-5 py-24 text-white md:px-10 md:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-[1130px]">
        {/* Section Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-14 grid grid-cols-1 items-end gap-7 md:grid-cols-[1.7fr_0.8fr] md:gap-12"
        >
          <div>
            <motion.span
              variants={revealVariants}
              className="mb-5 block text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--color-primary)]"
            >
              What Touches Your Paint
            </motion.span>

            <motion.h2
              variants={revealVariants}
              className="font-display text-5xl font-black uppercase leading-[0.9] tracking-[-0.045em] text-white md:text-6xl lg:text-[76px]"
            >
              PRODUCTS WE TRUST.
            </motion.h2>
          </div>

          <motion.p
            variants={revealVariants}
            className="max-w-[350px] pb-1 text-sm leading-[1.85] text-white/65 md:ml-auto md:text-[16px]"
          >
            pH-neutral, body-shop safe, chosen bay by bay. No acids, no
            silicones, no shortcuts.
          </motion.p>
        </motion.div>

        {/* Product Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {products.map((product) => (
            <motion.article
              key={product.name}
              variants={revealVariants}
              whileHover={{
                y: -6,
                transition: { duration: 0.3 },
              }}
              className="group flex min-w-0 flex-col overflow-hidden rounded-[25px] border border-white/[0.07] bg-[#20252a] p-3.5 transition-colors duration-300 hover:border-white/20 md:p-3.5"
            >
              {/* Product Image */}
              <div className="relative aspect-[1.15/1] overflow-hidden rounded-[16px] bg-[#343a40]">
                <motion.img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
                />

                <div className="absolute inset-0 bg-black/[0.04] transition-colors duration-500 group-hover:bg-transparent" />
              </div>

              {/* Product Information */}
              <div className="flex flex-1 flex-col px-2.5 pb-2 pt-5">
                {/* Bay Label */}
                <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-[var(--color-primary)]">
                  {product.bay}
                </span>

                {/* Product Name */}
                <h3 className="font-display mt-3 text-[24px] font-bold uppercase leading-[0.98] tracking-[-0.025em] text-white md:text-[25px]">
                  {product.name}
                </h3>

                {/* Description */}
                <p className="mt-4 text-[14px] leading-[1.8] text-white/60">
                  {product.description}
                </p>

                {/* Product Tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 px-2.5 py-1.5 text-[9px] font-bold tracking-[0.1em] text-white/80 transition-colors duration-300 group-hover:border-[var(--color-primary)]/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
