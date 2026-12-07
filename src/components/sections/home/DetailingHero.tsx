import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";

import dirtyCar from "/images/car-dirty.avif";
import foamCar from "/images/car-foam.avif";
import rinseCar from "/images/car-rinse.avif";
import polishedCar from "/images/car-clean.avif";

type WashStep = {
  id: number;
  number: string;
  title: string;
  image: string;
  shortTitle: string;
};

const steps: WashStep[] = [
  {
    id: 1,
    number: "01",
    title: "A DEEP CLEAN STARTS HERE.",
    shortTitle: "Pre-Wash",
    image: dirtyCar,
  },
  {
    id: 2,
    number: "02",
    title: "SNOW FOAM LIFTS EVERY GRAIN OF MUD.",
    shortTitle: "Snow Foam",
    image: foamCar,
  },
  {
    id: 3,
    number: "03",
    title: "A PRESSURE RINSE TAKES IT ALL AWAY.",
    shortTitle: "Pressure Rinse",
    image: rinseCar,
  },
  {
    id: 4,
    number: "04",
    title: "GLOSS YOU CAN SEE YOURSELF IN.",
    shortTitle: "Final Finish",
    image: polishedCar,
  },
];

export default function DetailingHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Each transition occupies exactly one-third
  // of the total scroll progress.

  const foamReveal = useTransform(scrollYProgress, [0, 1 / 3], [100, 0]);

  const rinseReveal = useTransform(scrollYProgress, [1 / 3, 2 / 3], [100, 0]);

  const polishedReveal = useTransform(scrollYProgress, [2 / 3, 1], [100, 0]);

  // Continuous progress indicator: never resets.
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  // Position of the vertical wipe indicator.
  const foamPosition = useTransform(
    scrollYProgress,
    [0, 1 / 3],
    ["0%", "100%"],
  );

  const rinsePosition = useTransform(
    scrollYProgress,
    [1 / 3, 2 / 3],
    ["0%", "100%"],
  );

  const polishedPosition = useTransform(
    scrollYProgress,
    [2 / 3, 1],
    ["0%", "100%"],
  );

  // Update active step based on scroll progress.
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextStep = latest < 1 / 3 ? 0 : latest < 2 / 3 ? 1 : 2;

    setActiveStep(nextStep);
  });

  return (
    <section
      ref={containerRef}
      className="relative h-[400vh] bg-[var(--color-background)]"
    >
      {/* Sticky hero viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Background image stack */}
        <div className="absolute inset-0">
          {/* Initial dirty car image */}
          <img
            src={dirtyCar}
            alt="Dirty car before detailing"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Snow foam transition */}
          <motion.div
            className="absolute inset-0 z-[2]"
            style={{
              clipPath: useTransform(
                foamReveal,
                (value) => `inset(0 ${value}% 0 0)`,
              ),
            }}
          >
            <img
              src={foamCar}
              alt="Car covered in snow foam"
              className="h-full w-full object-cover object-center"
            />
          </motion.div>

          {/* Pressure rinse transition */}
          <motion.div
            className="absolute inset-0 z-[3]"
            style={{
              clipPath: useTransform(
                rinseReveal,
                (value) => `inset(0 ${value}% 0 0)`,
              ),
            }}
          >
            <img
              src={rinseCar}
              alt="Car being pressure rinsed"
              className="h-full w-full object-cover object-center"
            />
          </motion.div>

          {/* Final polished car transition */}
          <motion.div
            className="absolute inset-0 z-[4]"
            style={{
              clipPath: useTransform(
                polishedReveal,
                (value) => `inset(0 ${value}% 0 0)`,
              ),
            }}
          >
            <img
              src={polishedCar}
              alt="Fully detailed polished car"
              className="h-full w-full object-cover object-center"
            />
          </motion.div>

          {/* Image overlay */}
          <div className="absolute inset-0 z-[5] bg-black/30" />

          {/* Bottom gradient */}
          <div className="absolute inset-0 z-[5] bg-gradient-to-t from-black/80 via-transparent to-black/35" />
        </div>

        {/* Vertical wipe indicators */}
        <div className="pointer-events-none absolute inset-0 z-[6] ">
          {[foamPosition, rinsePosition, polishedPosition].map(
            (position, index) => (
              <motion.div
                key={index}
                className="absolute top-0 h-full w-[2px] bg-[var(--color-primary)] shadow-[0_0_18px_rgba(241,90,50,0.7)]"
                style={{
                  left: position,
                  opacity: activeStep === index ? 1 : 0,
                }}
              />
            ),
          )}
        </div>

        {/* Hero content */}
        <div className="relative z-[10] flex h-full flex-col justify-end px-5 pb-8 pt-5 sm:px-10 sm:pb-10 lg:px-16">
          {/* Main title */}
          <div className="mb-2 max-w-5xl">
            <div className="relative min-h-[100px] overflow-hidden sm:min-h-[130px] lg:min-h-[160px]">
              {[
                "FALL IN LOVE WITH YOUR CAR AGAIN.",
                "SNOW FOAM LIFTS EVERY GRAIN OF MUD.",
                "A PRESSURE RINSE TAKES IT ALL AWAY.",
                "GLOSS YOU CAN SEE YOURSELF IN.",
              ].map((title, index) => (
                <motion.h1
                  key={index}
                  initial={false}
                  animate={{
                    opacity: activeStep === index ? 1 : 0,
                    y: activeStep === index ? 0 : 24,
                  }}
                  transition={{
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-display absolute bottom-0 left-0 w-full text-3xl font-bold uppercase leading-[0.9] tracking-tight text-white sm:text-4xl lg:text-6xl"
                >
                  {title}
                </motion.h1>
              ))}
            </div>
          </div>

          {/* Bottom progress section */}
          <div className="w-full">
            {/* Steps */}
            <div className="mb-4 flex flex-row gap-4">
              {steps.map((step, index) => {
                const isActive = activeStep === index;
                // const isComplete = activeStep > index;

                return (
                  <div key={step.number} className="relative">
                    <motion.div
                      animate={{
                        opacity: isActive ? 1 : 0.65,
                        // y: isActive ? 0 : 3,
                      }}
                      transition={{
                        duration: 0.4,
                        ease: "easeOut",
                      }}
                    >
                      <h3
                        className={`font-body mt-1 text-sm uppercase tracking-wide transition-colors duration-500 sm:text-md ${
                          isActive ? "text-white" : "text-white/60"
                        }`}
                      >
                        {step.number} {step.shortTitle}
                      </h3>
                    </motion.div>
                  </div>
                );
              })}
            </div>

            {/* Continuous progress track */}
            <div className="relative h-[2px] w-full bg-white/25">
              <motion.div
                className="absolute left-0 top-0 h-full bg-[var(--color-primary)]"
                style={{
                  width: progressWidth,
                }}
              />

              {/* Progress endpoint */}
              <motion.div
                className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-[var(--color-primary)] bg-[var(--color-background)]"
                style={{
                  left: progressWidth,
                  x: "-50%",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
