import AnimateOnScroll from "@/components/Common/AnimateOnScroll";

const problems = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
    headline: "Comprehensive by design.",
    body: "Your BI teams cast a wide net so nothing is missed. That's exactly right — and it's a lot to scan, every morning.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="9" width="4" height="7" rx="1" />
        <rect x="10" y="9" width="4" height="7" rx="1" />
        <rect x="17" y="9" width="4" height="7" rx="1" />
      </svg>
    ),
    headline: "What matters moves.",
    body: "The few things that need a decision today shift constantly — by where they stand now, or by where they're trending. A static dashboard can't rank that.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    headline: "No owner, no action.",
    body: "When a metric turns red, nobody knows who responds, or how urgently.",
  },
];

const Features = () => {
  return (
    <section id="problem" className="py-16 md:py-20 lg:py-28">
      <div className="container">

        {/* Section header */}
        <AnimateOnScroll className="mx-auto mb-14 max-w-[660px] text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            The Problem
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-black dark:text-white sm:text-4xl">
            You shouldn&apos;t have to choose.
          </h2>
          <p className="mx-auto mt-4 max-w-[560px] text-base text-body-color dark:text-body-color-dark">
            A dashboard can be concise or comprehensive. Concise risks missing
            what matters; comprehensive buries it. And what matters changes day
            to day — so no fixed view can keep up.
          </p>
        </AnimateOnScroll>

        {/* 3-column pain points */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {problems.map((p, i) => (
            <AnimateOnScroll key={i} delay={(i as 0 | 1 | 2)}>
              <div className="h-full rounded-xl border border-stroke bg-white p-7 shadow-one dark:border-strokedark dark:bg-gray-dark">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  {p.icon}
                </div>
                <h3 className="mb-2 text-lg font-bold text-black dark:text-white">
                  {p.headline}
                </h3>
                <p className="text-sm leading-relaxed text-body-color dark:text-body-color-dark">
                  {p.body}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        {/* Bottom kicker */}
        <AnimateOnScroll className="mt-10 text-center">
          <p className="text-sm font-medium text-body-color dark:text-body-color-dark">
            The bottleneck was never your data or your dashboards.{" "}
            <span className="font-bold text-black dark:text-white">
              It&apos;s surfacing the few decisions that matter today.
            </span>
          </p>
        </AnimateOnScroll>

      </div>
    </section>
  );
};

export default Features;
