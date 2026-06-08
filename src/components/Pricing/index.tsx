const capabilities = [
  {
    title: "Intelligent KPI Design",
    description:
      "Navigator constructs metrics framed as the questions leaders ask — not raw field names. Ratios, rates, risk signals, and forecasts derived from your existing data.",
  },
  {
    title: "Role-Aware Dashboards",
    description:
      "One platform, multiple perspectives. Executives get the headline. Managers get the operational levers. Analysts get the full depth.",
  },
  {
    title: "Predictive Intelligence",
    description:
      "Where your data supports it, Navigator surfaces forecasts with confidence ranges — so leaders see not just where things are, but where they're heading and how certain that is.",
  },
  {
    title: "The Continuous Brief",
    description:
      "Context, trend, and recommended focus delivered alongside every metric. Regenerated automatically as your data moves. Insight before action, not after.",
  },
  {
    title: "The Right Visualization, Automatically",
    description:
      "Navigator selects from a full library of chart types — choosing the one that tells each story most clearly, instead of defaulting to bars and lines.",
  },
  {
    title: "Always Current",
    description:
      "Navigator monitors your data continuously. When values change, the intelligence refreshes. When your underlying reports change, it adapts. The decision layer never goes stale.",
  },
  {
    title: "Works With What You Have",
    description:
      "No rip-and-replace. Navigator sits on top of your existing Tableau investment and makes it dramatically more valuable.",
  },
  {
    title: "Self-Verifying Intelligence",
    description:
      "Navigator reviews its own output, checks for gaps, and surfaces metrics your dashboards were missing — the way a good analyst double-checks their work.",
  },
];

const Pricing = () => {
  return (
    <section id="capabilities" className="relative z-10 py-16 md:py-20 lg:py-28">
      <div className="container">
        <div className="mx-auto max-w-[760px] text-center mb-14">
          <h2 className="mb-4 text-3xl font-bold text-black dark:text-white sm:text-4xl">
            Built for how decisions actually get made.
          </h2>
          <p className="text-base text-body-color dark:text-body-color-dark sm:text-lg">
            Every capability in Navigator exists to close the distance between insight and action.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2 lg:grid-cols-2">
          {capabilities.map((cap, i) => (
            <div
              key={i}
              className="flex gap-5 rounded-xl border border-stroke bg-white p-6 shadow-sm dark:border-strokedark dark:bg-gray-dark"
            >
              <div className="mt-1 flex-shrink-0">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <svg width="16" height="16" viewBox="0 0 16 13" className="fill-current">
                    <path d="M5.8535 12.6631C5.65824 12.8584 5.34166 12.8584 5.1464 12.6631L0.678505 8.1952C0.483242 7.99994 0.483242 7.68336 0.678505 7.4881L2.32921 5.83739C2.52467 5.64193 2.84166 5.64216 3.03684 5.83791L5.14622 7.95354C5.34147 8.14936 5.65859 8.14952 5.85403 7.95388L13.3797 0.420561C13.575 0.22513 13.8917 0.225051 14.087 0.420383L15.7381 2.07143C15.9333 2.26669 15.9333 2.58327 15.7381 2.77854L5.8535 12.6631Z" />
                  </svg>
                </span>
              </div>
              <div>
                <h3 className="mb-2 text-lg font-bold text-black dark:text-white">
                  {cap.title}
                </h3>
                <p className="text-base leading-relaxed text-body-color dark:text-body-color-dark">
                  {cap.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
