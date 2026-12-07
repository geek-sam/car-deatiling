const services = [
  "INTERIOR STEAM",
  "CALIPER DETAIL",
  "SNOW FOAM",
  "HAND WASH",
  "CLAY BAR",
  "CERAMIC ARMOR",
];

export default function ServiceMarquee() {
  return (
    <section className="service-marquee relative overflow-hidden bg-[#111317] py-5 md:py-7">
      <div className="service-marquee-track flex w-max items-center">
        {/* Duplicate groups for seamless looping */}
        {[0, 1].map((group) => (
          <div
            key={group}
            className="flex shrink-0 items-center"
            aria-hidden={group === 1}
          >
            {services.map((service, index) => (
              <div
                key={`${group}-${service}`}
                className="flex shrink-0 items-center"
              >
                <span
                  className={`service-marquee-text font-display whitespace-nowrap text-[32px] font-black uppercase leading-none tracking-tight md:text-[48px] ${
                    index % 2 === 0 ? "text-white" : "service-marquee-outline"
                  }`}
                >
                  {service}
                </span>

                <span className="mx-5 text-[var(--color-primary)] text-2xl md:mx-8 md:text-3xl">
                  •
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
