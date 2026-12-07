import { useCallback, useEffect, useRef, useState } from "react";

export type Stage = {
  /** Short name shown in the stage tracker and on the scrub-line pill */
  label: string;
  /** Full-bleed photo for this stage. All stages should share the same framing. */
  image: string;
  alt: string;
  headline: string;
  /** Backdrop used until/unless the image loads, so the wipe is always visible */
  tint: string;
};

export const DEFAULT_STAGES: Stage[] = [
  {
    label: "Dirty",
    image: "/images/car-dirty.avif",
    alt: "A sports coupe caked in dried mud in a lit studio bay",
    headline: "Fall in love with your car again.",
    tint: "linear-gradient(180deg,#0b0d12,#1b1d22)",
  },
  {
    label: "Foam",
    image: "/images/car-foam.avif",
    alt: "The same coupe covered in thick snow foam",
    headline: "Snow foam lifts every grain of mud.",
    tint: "linear-gradient(180deg,#10131a,#2a2f3a)",
  },
  {
    label: "Rinse",
    image: "/images/car-rinse.avif",
    alt: "The coupe rinsed, paint still beaded with water",
    headline: "A pressure rinse takes it all away.",
    tint: "linear-gradient(180deg,#10151d,#2b3340)",
  },
  {
    label: "Clean",
    image: "/images/car-clean.avif",
    alt: "The coupe dry and glossy under the studio lights",
    headline: "Gloss you can see yourself in.",
    tint: "linear-gradient(180deg,#121823,#323c4c)",
  },
];

/* ------------------------------------------------------------------ */
/* Timeline                                                            */
/* ------------------------------------------------------------------ */

/** Share of the scroll runway before the first wipe / after the last one */
const LEAD = 0.08;
const TAIL = 0.1;
/** Pause between wipes so each stage "rests" for a beat */
const GAP = 0.08;
/** Softness of the wipe edge, in % of viewport width */
const FEATHER = 6;

const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));
const smooth = (t: number) => t * t * (3 - 2 * t);
const pad = (n: number) => String(n).padStart(2, "0");

type Props = {
  stages?: Stage[];
  /** Scroll runway in viewport heights. Longer = slower scrub. */
  runway?: number;
};

export default function ScrollHero({
  stages = DEFAULT_STAGES,
  runway = 4,
}: Props) {
  const wipes = stages.length - 1;

  const sectionRef = useRef<HTMLElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const headlineRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const scrubRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  // Only values that change text are React state; everything per-frame is
  // written straight to the DOM so scrolling never triggers a re-render.
  const [activeStage, setActiveStage] = useState(0);
  const [pillIndex, setPillIndex] = useState(0);

  const wipeLength = (1 - LEAD - TAIL - GAP * (wipes - 1)) / wipes;
  const wipeStart = useCallback(
    (i: number) => LEAD + i * (wipeLength + GAP),
    [wipeLength],
  );

  const update = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;

    const rect = section.getBoundingClientRect();
    const total = rect.height - window.innerHeight;
    const progress = clamp(total > 0 ? -rect.top / total : 0);

    // Per-wipe progress, 0 → 1
    const w = Array.from({ length: wipes }, (_, i) =>
      clamp((progress - wipeStart(i)) / wipeLength),
    );

    // 1. Photo layers: layer i+1 is revealed left→right by a feathered mask
    w.forEach((value, i) => {
      const layer = layerRefs.current[i + 1];
      if (!layer) return;
      const x = -FEATHER + value * (100 + FEATHER * 2);
      const mask = `linear-gradient(90deg,#000 ${x - FEATHER}%,transparent ${x}%)`;
      layer.style.maskImage = mask;
      layer.style.webkitMaskImage = mask;
    });

    // 2. Scrub line + pill ride the active wipe's edge
    const live = w.findIndex((v) => v > 0 && v < 1);
    const scrub = scrubRef.current;
    if (scrub) {
      if (live >= 0) {
        const x = -FEATHER + w[live] * (100 + FEATHER * 2) - FEATHER / 2;
        scrub.style.transform = `translate3d(${(x / 100) * window.innerWidth}px,0,0)`;
        scrub.style.opacity = "1";
      } else {
        scrub.style.opacity = "0";
      }
    }
    if (live >= 0) setPillIndex((p) => (p === live ? p : live));

    // 3. Headlines cross-slide in sync with each wipe
    stages.forEach((_, k) => {
      const el = headlineRefs.current[k];
      if (!el) return;
      const enter = k === 0 ? 1 : smooth(clamp((w[k - 1] - 0.25) / 0.5));
      const exit = k === wipes ? 0 : smooth(clamp((w[k] - 0.25) / 0.5));
      const opacity = enter * (1 - exit);
      const y = (1 - enter) * 45 - exit * 45;
      el.style.opacity = String(opacity);
      el.style.transform = `translate3d(0,${y}%,0)`;
    });

    // 4. Stage tracker + progress bar
    const active = w.filter((v) => v >= 0.5).length;
    setActiveStage((a) => (a === active ? a : active));
    if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
  }, [stages, wipes, wipeLength, wipeStart]);

  useEffect(() => {
    let raf = 0;
    const onFrame = () => {
      raf = 0;
      update();
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(onFrame);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [update]);

  const pillStage = stages[Math.min(pillIndex + 1, wipes)];

  return (
    <section
      ref={sectionRef}
      aria-label="Wash process"
      style={{ height: `${runway * 100}vh` }}
      className="relative"
    >
      <h1 className="sr-only">{stages[0].headline}</h1>
      <div className="sticky top-0 h-screen overflow-hidden bg-ink">
        {/* Photo layers (stacked, later stages on top) */}
        {stages.map((stage, i) => (
          <div
            key={stage.label}
            ref={(el) => {
              layerRefs.current[i] = el;
            }}
            className="absolute inset-0"
            style={{
              background: stage.tint,
              // Layers above the first start fully hidden; update() reveals them
              ...(i > 0 && {
                maskImage: "linear-gradient(90deg,transparent,transparent)",
                WebkitMaskImage:
                  "linear-gradient(90deg,transparent,transparent)",
              }),
            }}
          >
            <img
              src={stage.image}
              alt={i === 0 ? stage.alt : ""}
              aria-hidden={i !== 0}
              draggable={false}
              className="size-full object-cover object-center select-none"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
        ))}

        {/* Legibility gradients */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,9,.55)_0%,transparent_22%,transparent_58%,rgba(5,6,9,.85)_100%)]"
        />

        {/* Scrub line + stage pill */}
        <div
          ref={scrubRef}
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-0 opacity-0 transition-opacity duration-150"
        >
          <div className="absolute inset-y-0 -left-px w-0.5 bg-[var(--color-primary)] shadow-[0_0_18px_4px_rgba(232,83,43,.55),0_0_80px_20px_rgba(232,83,43,.25)]" />
          <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2">
            <span className="flex items-center gap-1.5 rounded-full bg-[var(--color-primary)] px-3 py-1.5 font-mono text-[11px] font-bold tracking-wider whitespace-nowrap text-black uppercase">
              <span className="size-1.5 rounded-full bg-black" />
              {pad(pillIndex + 1)} {pillStage.label}
            </span>
          </div>
        </div>

        {/* Headline + tracker */}
        <div className="absolute inset-x-0 bottom-0 px-5 pb-6 md:px-[3.3vw] md:pb-8">
          <div
            className="relative"
            style={{ height: "clamp(2.6rem, 5.4vw, 6.4rem)" }}
            aria-live="polite"
          >
            {stages.map((stage, i) => (
              <p
                key={stage.label}
                ref={(el) => {
                  headlineRefs.current[i] = el;
                }}
                aria-hidden={i !== activeStage}
                className="absolute inset-x-0 bottom-0 font-display text-[clamp(1.5rem,4.5vw,3rem)] leading-none font-extrabold tracking-tight text-white uppercase will-change-transform"
                style={{ opacity: i === 0 ? 1 : 0 }}
              >
                {stage.headline}
              </p>
            ))}
          </div>

          <ol className="mt-4 flex gap-5 font-mono text-[11px] font-bold tracking-widest uppercase md:text-xs">
            <li
              className={`${activeStage === 0 ? "opacity-100" : "opacity-0"} text-white transition-colors`}
              aria-current="step"
            >
              Scroll to Wash
            </li>
            {stages.map((stage, i) => (
              <li
                key={stage.label}
                aria-current={i === activeStage ? "step" : undefined}
                className={
                  i === activeStage
                    ? "text-white transition-colors"
                    : "text-white/35 transition-colors"
                }
              >
                {pad(i + 1)} {stage.label}
              </li>
            ))}
          </ol>

          <div className="mt-3 h-0.5 w-full bg-white/15">
            <div
              ref={barRef}
              className="h-full origin-left scale-x-0 bg-[var(--color-primary)] will-change-transform"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
