import AnimateOnScroll from "@/components/Common/AnimateOnScroll";

const capabilities = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/>
        <rect x="9" y="3" width="6" height="4" rx="1"/>
        <path d="M9 12h6M9 16h4"/>
      </svg>
    ),
    title: "Daily Executive Briefing",
    body: "Every morning: what matters today, why it matters, and what to do — delivered automatically.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l6-6 4 4 8-8"/>
        <path d="M17 7h4v4"/>
      </svg>
    ),
    title: "Predictive Prioritization",
    body: "Navigator shows the top-priority items that matter today. Some are already red or yellow, ranked by how important they are to the business. Others look fine today but are heading for trouble — Navigator's predictive intelligence pulls those forward and flags them while there's still time to act, turning a wall of green into the few signals that deserve attention.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
      </svg>
    ),
    title: "Role-Aware Intelligence",
    body: "Executives get the headline; operational leaders get the specific lever to pull. One application, tuned to each decision-maker.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    title: "Faster, Aligned Decisions",
    body: "Everyone works from the same narrative — no competing interpretations, no stale reports.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
      </svg>
    ),
    title: "Zero Maintenance",
    body: "Your briefing is rebuilt fresh each day from your latest Tableau data. No dashboards to build, no reports to maintain.",
  },
];

const Pricing = () => {
  return (
    <section id="capabilities" className="relative z-10 py-16 md:py-20 lg:py-28">
      <div className="container">

        <AnimateOnScroll className="mx-auto mb-14 max-w-[600px] text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Capabilities
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-black dark:text-white sm:text-4xl">
            Built for how decisions
            <br />
            actually get made.
          </h2>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {capabilities.map((cap, i) => (
            <AnimateOnScroll key={i} delay={((i % 2) as 0 | 1)}>
              <div className="flex h-full gap-5 rounded-xl border border-stroke bg-white p-6 shadow-one dark:border-strokedark dark:bg-gray-dark">
                <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  {cap.icon}
                </div>
                <div>
                  <h3 className="mb-1.5 text-base font-bold text-black dark:text-white">
                    {cap.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-body-color dark:text-body-color-dark">
                    {cap.body}
                  </p>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Pricing;
