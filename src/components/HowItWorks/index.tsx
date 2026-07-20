import AnimateOnScroll from "@/components/Common/AnimateOnScroll";

/* Brand Guidelines v3 §1.7 (Enterprise-grade security & compliance / Light-Touch
   Install) and §3.4 (mechanism vs. message — time-series models drive ranking;
   LLMs only generate the plain-language insight). */
const steps = [
  {
    k: "01",
    title: "Connect — Light-Touch Install",
    body: "An executive initiates setup. The only step for IT is issuing a Tableau access token — one step and a thin activation assist, no heavy project. Navigator reads the metrics it needs into its own secure, encrypted environment, protected by enterprise-grade security and compliance.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
  {
    k: "02",
    title: "Navigator prioritizes the day",
    body: "Time-series predictive models rank what matters today — what's already off track, plus what forecasting flags as heading for trouble while there's still time to act. A wall of green becomes the few signals that deserve attention.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M17 7h4v4" />
      </svg>
    ),
  },
  {
    k: "03",
    title: "Each leader gets their briefing",
    body: "Every morning, each decision-maker receives a personalized briefing in plain language: what matters today, why it matters, and what to do about it. Decisions, not dashboards — rebuilt fresh from your latest data.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16v12H5.2L4 17.5V4z" />
        <path d="M8 9h8M8 12.5h5" />
      </svg>
    ),
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-16 md:py-20 lg:py-28">
      <div className="container">
        <AnimateOnScroll className="mx-auto mb-14 max-w-[640px] text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            How It Works
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-black dark:text-white sm:text-4xl">
            From Tableau to decision —
            <br />
            in one morning.
          </h2>
          <p className="mt-4 text-base text-body-color dark:text-body-color-dark">
            A separate application that runs alongside your existing BI. Nothing is
            migrated, rebuilt, or replaced.
          </p>
        </AnimateOnScroll>

        <div className="relative grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Connecting hairline on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[34px] hidden h-px bg-gradient-to-r from-transparent via-stroke to-transparent md:block dark:via-strokedark"
          />
          {steps.map((s, i) => (
            <AnimateOnScroll key={i} delay={(i as 0 | 1 | 2)}>
              <div className="relative h-full rounded-2xl border border-stroke bg-white p-7 shadow-one dark:border-strokedark dark:bg-gray-dark">
                <div className="mb-5 flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-mist text-navy dark:bg-white/5 dark:text-teal">
                    {s.icon}
                  </span>
                  <span className="metric text-2xl font-bold text-stroke dark:text-strokedark">
                    {s.k}
                  </span>
                </div>
                <h3 className="mb-2 text-lg font-bold text-black dark:text-white">
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-body-color dark:text-body-color-dark">
                  {s.body}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
