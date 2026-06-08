const steps = [
  {
    number: "01",
    title: "Connect",
    description:
      "Securely connect Navigator to your Tableau environment. It uses your existing views as the source of truth — no data migration, no warehouse changes, no re-modeling.",
  },
  {
    number: "02",
    title: "Understand",
    description:
      "Navigator's AI reads your entire workbook: every view, field, calculation, and dimension. It maps your data to real business domains and identifies the decisions that data should be driving.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "It builds a complete, multi-persona intelligence platform — KPIs phrased as business questions, the right chart for every story, predictive metrics with confidence ranges, and dashboards tailored to executive, manager, and analyst roles.",
  },
  {
    number: "04",
    title: "Deliver & Refresh",
    description:
      "Navigator continuously monitors your data. When something changes, it regenerates the narrative — the daily brief — automatically. Leaders open Navigator and see what changed, why it matters, and what needs attention. Every time.",
  },
];

const AboutSectionOne = () => {
  return (
    <section id="how-it-works" className="pt-16 md:pt-20 lg:pt-28">
      <div className="container">
        <div className="border-b border-body-color/[.15] pb-16 dark:border-white/[.15] md:pb-20 lg:pb-28">
          <div className="mx-auto max-w-[760px] text-center mb-14">
            <h2 className="mb-4 text-3xl font-bold text-black dark:text-white sm:text-4xl">
              Four steps. Zero rebuilding.
            </h2>
            <p className="text-base text-body-color dark:text-body-color-dark sm:text-lg">
              From connection to a living decision surface — typically in minutes, not months.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-xl border border-stroke bg-white p-8 shadow-sm dark:border-strokedark dark:bg-gray-dark"
              >
                <div className="mb-4 flex items-center gap-4">
                  <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-white">
                    {step.number}
                  </span>
                  <h3 className="text-xl font-bold text-black dark:text-white">
                    {step.title}
                  </h3>
                </div>
                <p className="text-base text-body-color dark:text-body-color-dark leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSectionOne;
