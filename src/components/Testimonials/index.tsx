import AnimateOnScroll from "@/components/Common/AnimateOnScroll";

const personas = [
  {
    role: "For the Executive",
    icon: (
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
        <path d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14 14-6.268 14-14S23.732 2 16 2zm0 5a4 4 0 110 8 4 4 0 010-8zm0 20a10.89 10.89 0 01-8-3.49C8.08 21.37 12.05 20 16 20s7.92 1.37 8 3.51A10.89 10.89 0 0116 27z" fill="currentColor"/>
      </svg>
    ),
    headline: "See the state of the business in plain language.",
    body: "What&apos;s healthy, what&apos;s at risk, and what needs a decision today — before opening a single dashboard.",
  },
  {
    role: "For the Operational Leader",
    icon: (
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
        <path d="M4 6h24v4H4zm0 8h16v4H4zm0 8h20v4H4z" fill="currentColor"/>
      </svg>
    ),
    headline: "Know which lever to pull — and where.",
    body: "Navigator points to the specific team, region, or segment where your intervention changes the outcome.",
  },
  {
    role: "For the Analyst",
    icon: (
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
        <path d="M4 28V4h4v16l4-8 4 8 4-12 4 12V4h4v24H4z" fill="currentColor"/>
      </svg>
    ),
    headline: "Skip the dashboard build. Focus on judgment.",
    body: "Navigator handles the construction and continuous interpretation so your team spends time on what matters.",
  },
];

const Testimonials = () => {
  return (
    <section className="dark:bg-bg-color-dark bg-gray-light relative z-10 py-16 md:py-20 lg:py-28">
      <div className="container">

        <AnimateOnScroll className="mx-auto mb-14 max-w-[600px] text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Who It&apos;s For
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-black dark:text-white sm:text-4xl">
            Intelligence tuned to every
            <br />
            level of leadership.
          </h2>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {personas.map((p, i) => (
            <AnimateOnScroll key={i} delay={(i as 0 | 1 | 2)}>
              <div className="h-full rounded-xl border border-stroke bg-white p-7 shadow-one dark:border-strokedark dark:bg-gray-dark">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  {p.icon}
                </div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-body-color dark:text-body-color-dark">
                  {p.role}
                </p>
                <h3 className="mb-3 text-base font-bold text-black dark:text-white">
                  {p.headline}
                </h3>
                <p
                  className="text-sm leading-relaxed text-body-color dark:text-body-color-dark"
                  dangerouslySetInnerHTML={{ __html: p.body }}
                />
              </div>
            </AnimateOnScroll>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
