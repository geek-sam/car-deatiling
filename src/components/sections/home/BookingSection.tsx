import { useMemo, useState } from "react";
import type { FormEvent } from "react";

type Service = {
  id: string;
  name: string;
  duration: string;
  image: string;
};

type Package = {
  id: string;
  name: string;
  price: number;
  services: string[];
};

const services: Service[] = [
  {
    id: "wash",
    name: "Hand wash & dry",
    duration: "45 MIN",
    image: "/images/booking/wash.jpg",
  },
  {
    id: "interior",
    name: "Interior detail",
    duration: "2 H",
    image: "/images/booking/interior.jpg",
  },
  {
    id: "clay",
    name: "Clay bar treatment",
    duration: "1 H",
    image: "/images/booking/clay.jpg",
  },
  {
    id: "paint",
    name: "Paint correction",
    duration: "1 DAY",
    image: "/images/booking/paint.jpg",
  },
  {
    id: "ceramic",
    name: "Ceramic coating",
    duration: "1–2 DAYS",
    image: "/images/booking/ceramic.jpg",
  },
  {
    id: "wheels",
    name: "Wheel & caliper detail",
    duration: "1.5 H",
    image: "/images/booking/wheels.jpg",
  },
  {
    id: "headlight",
    name: "Headlight restoration",
    duration: "1 H",
    image: "/images/booking/headlight.jpg",
  },
  {
    id: "engine",
    name: "Engine bay clean",
    duration: "1 H",
    image: "/images/booking/engine.jpg",
  },
];

const packages: Package[] = [
  {
    id: "rinse",
    name: "Rinse",
    price: 39,
    services: ["wash"],
  },
  {
    id: "restore",
    name: "Restore",
    price: 149,
    services: ["wash", "clay", "interior"],
  },
  {
    id: "showroom",
    name: "Showroom",
    price: 590,
    services: ["wash", "clay", "interior", "paint", "ceramic", "wheels"],
  },
];

const timeWindows = [
  { id: "morning", name: "Morning", time: "8:00 – 11:00" },
  { id: "midday", name: "Midday", time: "11:00 – 14:00" },
  { id: "afternoon", name: "Afternoon", time: "14:00 – 17:00" },
  { id: "evening", name: "Evening", time: "17:00 – 19:00" },
];

const confirmationOptions = [
  {
    id: "sms",
    name: "Text message",
    description: "A quick SMS with your slot.",
  },
  {
    id: "email",
    name: "Email",
    description: "Confirmation and a reminder the day before.",
  },
  {
    id: "phone",
    name: "Phone call",
    description: "We'll call to talk it through.",
  },
  {
    id: "calendar",
    name: "Calendar invite",
    description: "Sent to your email, ready to accept.",
  },
];

type FormErrors = Record<string, string>;

const today = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const initialForm = {
  date: "",
  timeWindow: "",
  confirmation: "sms",
  name: "",
  email: "",
  phone: "",
  car: "",
  message: "",
};

export default function BookingSection() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedPackage, setSelectedPackage] = useState("");
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [apiError, setApiError] = useState("");

  const selectedPackageData = packages.find(
    (pkg) => pkg.id === selectedPackage,
  );

  const estimatedTotal = useMemo(() => {
    return selectedPackageData?.price ?? 0;
  }, [selectedPackageData]);

  const updateField = (field: keyof typeof initialForm, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));

    setErrors((previous) => {
      const next = { ...previous };
      delete next[field];
      return next;
    });

    setSuccess("");
    setApiError("");
  };

  const toggleService = (id: string) => {
    setSelectedServices((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );

    // Manual service changes convert the selection to a custom request.
    setSelectedPackage("");
    setSuccess("");
    setApiError("");
  };

  const selectPackage = (id: string) => {
    if (id === "none") {
      setSelectedPackage("");
      setSuccess("");
      return;
    }

    const pkg = packages.find((item) => item.id === id);

    if (!pkg) return;

    setSelectedPackage(id);
    setSelectedServices(pkg.services);
    setSuccess("");
    setApiError("");
  };

  const selectDate = (value: string) => {
    if (!value) {
      updateField("date", "");
      return;
    }

    const selectedDate = new Date(`${value}T12:00:00`);
    const isMonday = selectedDate.getDay() === 1;

    if (isMonday) {
      setErrors((previous) => ({
        ...previous,
        date: "We are closed on Mondays. Please select another day.",
      }));
      return;
    }

    updateField("date", value);
  };

  const validate = () => {
    const nextErrors: FormErrors = {};

    if (selectedServices.length === 0) {
      nextErrors.services = "Select at least one service or package.";
    }

    if (!form.date) {
      nextErrors.date = "Please select an appointment date.";
    } else {
      const chosen = new Date(`${form.date}T12:00:00`);
      if (chosen.getDay() === 1) {
        nextErrors.date = "We are closed on Mondays.";
      }
      if (form.date < today()) {
        nextErrors.date = "Please select a future date.";
      }
    }

    if (!form.timeWindow) {
      nextErrors.timeWindow = "Choose a time window.";
    }

    if (!form.confirmation) {
      nextErrors.confirmation = "Choose a confirmation method.";
    }

    if (!form.name.trim()) {
      nextErrors.name = "Enter your name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    const phoneDigits = form.phone.replace(/\D/g, "");

    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      nextErrors.phone = "Enter a valid phone number.";
    }

    if (!form.car.trim()) {
      nextErrors.car = "Enter your car details.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSuccess("");
    setApiError("");

    if (!validate()) return;

    setSubmitting(true);

    const selectedServiceNames = selectedServices.map(
      (id) => services.find((service) => service.id === id)?.name,
    );

    const payload = {
      name: form.name,
      email: form.email,
      phone: form.phone,
      car: form.car,
      date: form.date,

      time_window: timeWindows.find((item) => item.id === form.timeWindow)
        ?.name,

      preferred_time: timeWindows.find((item) => item.id === form.timeWindow)
        ?.time,

      confirmation_method: confirmationOptions.find(
        (item) => item.id === form.confirmation,
      )?.name,

      services: selectedServiceNames.join(", "),

      package: selectedPackageData
        ? selectedPackageData.name
        : "Custom booking",

      estimated_price: selectedPackageData
        ? `$${selectedPackageData.price}`
        : "To be confirmed",

      message: form.message,

      _subject: `New Appointment Request - ${form.name}`,
    };

    try {
      const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.errors
            ?.map((error: { message: string }) => error.message)
            .join(", ") || "Unable to submit your request.",
        );
      }

      setSuccess(
        "Your appointment request has been submitted successfully. We will contact you shortly.",
      );

      setSelectedServices([]);
      setSelectedPackage("");
      setForm(initialForm);
      setErrors({});
    } catch (error) {
      setApiError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const sendWhatsAppBooking = () => {
    if (!validate()) return;

    const selectedNames = selectedServices
      .map((id) => services.find((service) => service.id === id)?.name)
      .join(", ");

    const packageName = selectedPackageData
      ? selectedPackageData.name
      : "Custom booking";

    const message = `
NEW APPOINTMENT REQUEST

Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}

Car: ${form.car}

Services: ${selectedNames}
Package: ${packageName}

Date: ${form.date}
Time: ${form.timeWindow}

Confirmation: ${form.confirmation}

Message: ${form.message}
  `;

    const whatsappNumber = "14805550142";

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message,
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  const inputClass = (field: string) =>
    `w-full rounded-lg border ${
      errors[field] ? "border-red-500" : "border-white/10"
    } bg-[#1d2024] px-3.5 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[var(--color-primary)]`;

  const labelClass =
    "mb-2 block text-[9px] font-bold uppercase tracking-[0.17em] text-[#7f8995]";

  return (
    <section
      id="contact"
      className="bg-[#111317] px-5 py-24 text-white md:px-10 md:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-[1050px]">
        {/* Header */}
        <div className="mb-9 grid grid-cols-1 gap-6 md:grid-cols-[1.7fr_0.8fr]">
          <div>
            <span className="mb-3 block text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-primary)]">
              Appointments
            </span>

            <h2 className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
              BOOK AN APPOINTMENT.
            </h2>
          </div>

          <p className="max-w-[310px] text-xs leading-[1.8] text-white/60 md:ml-auto md:pt-4">
            Pick your services, a day and how we should confirm. We reply within
            two hours during opening times.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_190px] lg:gap-9">
          {/* Booking Form */}
          <form onSubmit={handleSubmit} noValidate>
            {/* STEP 01 */}
            <div>
              <span className="text-[9px] font-bold tracking-[0.18em] text-[var(--color-primary)]">
                STEP 01
              </span>

              <h3 className="font-display mt-1 text-xl font-bold uppercase">
                CHOOSE YOUR SERVICES
              </h3>

              <p className="mb-4 text-[11px] text-white/55">
                Pick as many as you like.
              </p>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {services.map((service) => {
                  const active = selectedServices.includes(service.id);

                  return (
                    <button
                      key={service.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleService(service.id)}
                      className={`flex min-w-0 items-center gap-2.5 rounded-xl border p-2 text-left transition-all ${
                        active
                          ? "border-[var(--color-primary)] bg-[var(--color-primary)]/10"
                          : "border-white/[0.08] bg-[#1c1f23] hover:border-white/25"
                      }`}
                    >
                      <img
                        src={service.image}
                        alt=""
                        className="h-10 w-10 shrink-0 rounded-lg object-cover grayscale"
                      />

                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[11px] font-medium text-white">
                          {service.name}
                        </span>
                        <span className="mt-0.5 block text-[8px] font-bold tracking-[0.15em] text-[#737d89]">
                          {service.duration}
                        </span>
                      </span>

                      <span
                        className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border ${
                          active
                            ? "border-[var(--color-primary)] bg-[var(--color-primary)]"
                            : "border-white/20 bg-[#292e33]"
                        }`}
                      >
                        {active && (
                          <span className="text-[10px] font-bold text-black">
                            ✓
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              {errors.services && (
                <p className="mt-2 text-xs text-red-400">{errors.services}</p>
              )}

              {/* Packages */}
              <div className="mt-5">
                <span className="mb-2 block text-[9px] font-bold uppercase tracking-[0.17em] text-[#7f8995]">
                  OR CHOOSE A PACKAGE
                </span>

                <div className="flex flex-wrap gap-2">
                  <PackageOption
                    label="No package"
                    active={!selectedPackage}
                    onClick={() => selectPackage("none")}
                  />

                  {packages.map((pkg) => (
                    <PackageOption
                      key={pkg.id}
                      label={`${pkg.name} · $${pkg.price}`}
                      active={selectedPackage === pkg.id}
                      onClick={() => selectPackage(pkg.id)}
                    />
                  ))}
                </div>

                {selectedPackage && (
                  <p className="mt-2 text-[10px] text-[var(--color-primary)]">
                    Package selected. Choosing an individual service will
                    convert this into a custom service request.
                  </p>
                )}
              </div>
            </div>

            {/* STEP 02 */}
            <div className="mt-9">
              <span className="text-[9px] font-bold tracking-[0.18em] text-[var(--color-primary)]">
                STEP 02
              </span>

              <h3 className="font-display mt-1 text-xl font-bold uppercase">
                PICK A DATE & TIME
              </h3>

              <p className="mb-4 text-[11px] text-white/55">
                Tuesday to Sunday. We'll confirm the exact slot.
              </p>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_2fr]">
                {/* Date */}
                <div>
                  <label className={labelClass} htmlFor="booking-date">
                    DATE
                  </label>

                  <input
                    id="booking-date"
                    type="date"
                    min={today()}
                    value={form.date}
                    onChange={(e) => selectDate(e.target.value)}
                    className={`${inputClass("date")} [color-scheme:dark]`}
                  />

                  {errors.date && (
                    <p className="mt-1 text-[10px] text-red-400">
                      {errors.date}
                    </p>
                  )}
                </div>

                {/* Time windows */}
                <div>
                  <span className={labelClass}>TIME WINDOW</span>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {timeWindows.map((slot) => {
                      const active = form.timeWindow === slot.id;

                      return (
                        <button
                          key={slot.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => updateField("timeWindow", slot.id)}
                          className={`flex items-center gap-2 rounded-xl border p-2.5 text-left transition ${
                            active
                              ? "border-[var(--color-primary)] bg-[var(--color-primary)]/10"
                              : "border-white/[0.08] bg-[#1c1f23] hover:border-white/25"
                          }`}
                        >
                          <span
                            className={`h-3.5 w-3.5 shrink-0 rounded-full border ${
                              active
                                ? "border-[var(--color-primary)] bg-[var(--color-primary)]"
                                : "border-white/20"
                            }`}
                          />

                          <span>
                            <span className="block text-[10px] font-medium">
                              {slot.name}
                            </span>
                            <span className="mt-0.5 block font-mono text-[8px] tracking-wider text-[#7f8995]">
                              {slot.time}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {errors.timeWindow && (
                    <p className="mt-1 text-[10px] text-red-400">
                      {errors.timeWindow}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* STEP 03 */}
            <div className="mt-9">
              <span className="text-[9px] font-bold tracking-[0.18em] text-[var(--color-primary)]">
                STEP 03
              </span>

              <h3 className="font-display mt-1 text-xl font-bold uppercase">
                HOW SHOULD WE CONFIRM?
              </h3>

              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {confirmationOptions.map((option) => {
                  const active = form.confirmation === option.id;

                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => updateField("confirmation", option.id)}
                      className={`flex min-h-[65px] items-center gap-2 rounded-xl border p-3 text-left transition ${
                        active
                          ? "border-[var(--color-primary)] bg-[var(--color-primary)]/10"
                          : "border-white/[0.08] bg-[#1c1f23] hover:border-white/25"
                      }`}
                    >
                      <span
                        className={`h-3.5 w-3.5 shrink-0 rounded-full border ${
                          active
                            ? "border-[var(--color-primary)] bg-[var(--color-primary)]"
                            : "border-white/20"
                        }`}
                      />

                      <span>
                        <span className="block text-[10px] font-medium text-white">
                          {option.name}
                        </span>
                        <span className="mt-1 block text-[10px] leading-relaxed text-white/50">
                          {option.description}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CUSTOMER DETAILS */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="booking-name">
                  NAME
                </label>
                <input
                  id="booking-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Alex Morgan"
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  className={inputClass("name")}
                />
                {errors.name && (
                  <p className="mt-1 text-[10px] text-red-400">{errors.name}</p>
                )}
              </div>

              <div>
                <label className={labelClass} htmlFor="booking-email">
                  EMAIL
                </label>
                <input
                  id="booking-email"
                  type="email"
                  autoComplete="email"
                  placeholder="alex@email.com"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  className={inputClass("email")}
                />
                {errors.email && (
                  <p className="mt-1 text-[10px] text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label className={labelClass} htmlFor="booking-phone">
                  PHONE
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="(480) 555-0142"
                  value={form.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  className={inputClass("phone")}
                />
                {errors.phone && (
                  <p className="mt-1 text-[10px] text-red-400">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label className={labelClass} htmlFor="booking-car">
                  CAR
                </label>
                <input
                  id="booking-car"
                  type="text"
                  placeholder="Make, model, color"
                  value={form.car}
                  onChange={(e) => updateField("car", e.target.value)}
                  className={inputClass("car")}
                />
                {errors.car && (
                  <p className="mt-1 text-[10px] text-red-400">{errors.car}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="booking-message">
                  MESSAGE
                </label>
                <textarea
                  id="booking-message"
                  rows={3}
                  placeholder="Condition, anything we should know, preferred time..."
                  value={form.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  className={`${inputClass("message")} resize-none`}
                />
              </div>
            </div>

            {/* Submission Feedback */}
            {success && (
              <div
                role="status"
                className="mt-5 rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-300"
              >
                {success}
              </div>
            )}

            {apiError && (
              <div
                role="alert"
                className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300"
              >
                {apiError}
              </div>
            )}

            {/* Submit */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={submitting}
                className="flex min-h-[46px] items-center justify-center gap-3 rounded-full bg-[var(--color-primary)] px-6 text-[11px] font-bold text-black transition hover:bg-[var(--color-primary-hover)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-black" />
                {submitting ? "Submitting..." : "Request appointment"}
              </button>

              <button
                type="button"
                onClick={sendWhatsAppBooking}
                className="rounded-full min-h-[46px] border border-white/15 px-5 py-3 text-xs font-semibold text-white transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                Book via WhatsApp
              </button>

              <p className="text-[10px] text-white/45">
                No payment now. We confirm availability first.
              </p>
            </div>
          </form>

          {/* Studio Information Sidebar */}
          <aside className="space-y-6 lg:pt-[76px]">
            <InfoBlock title="STUDIO HOURS">
              <p className="text-[11px] text-white">Tue – Sun · 8:00 – 19:00</p>
              <p className="mt-2 text-[10px] text-white/50">Closed Mondays</p>
            </InfoBlock>

            <InfoBlock title="FIND US">
              <p className="text-[11px] leading-[1.7] text-white">
                4120 N Scottsdale Rd, Scottsdale, AZ 85251
              </p>
            </InfoBlock>

            <InfoBlock title="CALL">
              <a
                href="tel:+14805550142"
                className="text-[11px] text-white transition hover:text-[var(--color-primary)]"
              >
                (480) 555-0142
              </a>
            </InfoBlock>

            <InfoBlock title="EMAIL">
              <a
                href="mailto:hello@detailingcarstudio.com"
                className="break-all text-[11px] text-white transition hover:text-[var(--color-primary)]"
              >
                hello@detailingcarstudio.com
              </a>
            </InfoBlock>

            {selectedServices.length > 0 && (
              <div className="border-t border-white/10 pt-5">
                <span className={labelClass}>YOUR SELECTION</span>

                <p className="text-xs text-white">
                  {selectedServices.length} service(s) selected
                </p>

                {selectedPackageData && (
                  <p className="mt-2 text-sm font-bold text-[var(--color-primary)]">
                    ${estimatedTotal} · {selectedPackageData.name}
                  </p>
                )}
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}

function PackageOption({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`flex items-center gap-2 rounded-full border px-3 py-2 text-[10px] transition ${
        active
          ? "border-[var(--color-primary)] bg-[var(--color-primary)]/10 text-white"
          : "border-white/10 bg-[#1c1f23] text-white/75 hover:border-white/30"
      }`}
    >
      <span
        className={`h-3 w-3 rounded-full border ${
          active
            ? "border-[var(--color-primary)] bg-[var(--color-primary)]"
            : "border-white/20"
        }`}
      />
      {label}
    </button>
  );
}

function InfoBlock({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-white/10 pt-4">
      <span className="mb-2 block text-[8px] font-bold tracking-[0.2em] text-[#7f8995]">
        {title}
      </span>
      {children}
    </div>
  );
}
