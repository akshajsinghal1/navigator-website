const steps = [
  {
    number: "01",
    title: "Connect",
    description:
      "Point Navigator at your Tableau environment. No migration, no rebuilding — your existing investment becomes the foundation.",
  },
  {
    number: "02",
    title: "Understand",
    description:
      "Navigator maps your data to real business decisions — not field names. It identifies what matters to each leader and why.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "Role-aware briefings and KPIs are built automatically — framed as the questions executives and operational leaders actually ask.",
  },
  {
    number: "04",
    title: "Deliver & Refresh",
    description:
      "Every morning, every leader receives a briefing: what matters today, why it matters, what to do. Rebuilt fresh each day from your latest data.",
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
