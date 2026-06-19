const navigatorPoints = [
  {
    title: "Understands your business.",
    description:
      "It reads every view, field, and metric in your workbook and infers what the organization is actually trying to manage.",
  },
  {
    title: "Designs intelligence, not duplicates.",
    description:
      'It doesn\'t just re-skin your existing charts. It constructs new KPIs framed as the questions leaders actually ask: "Which facilities are at capacity risk tomorrow?" not "Bed Occupancy %."',
  },
  {
    title: "Speaks to every decision-maker.",
    description:
      "Executives and operational leaders each get a view tuned to how they think and what they own.",
  },
  {
    title: "Writes the brief.",
    description:
      "Every metric arrives with context, trend, risk, and the one insight that matters — rebuilt fresh each day from your latest data.",
  },
];

const MeetNavigator = () => {
  return (
    <section className="py-16 md:py-20 lg:py-28">
      <div className="container">
        <div className="-mx-4 flex flex-wrap items-center">
          {/* Left: intro text */}
          <div className="w-full px-4 lg:w-5/12">
            <div className="mb-12 lg:mb-0 max-w-[480px]">
              <h2 className="mb-5 text-3xl font-bold text-black dark:text-white sm:text-4xl">
                Meet Navigator
              </h2>
              <p className="mb-6 text-base leading-relaxed text-body-color dark:text-body-color-dark sm:text-lg">
                Navigator reads your Tableau data the way a seasoned operator would — then builds the daily decision intelligence your dashboards never could.
              </p>
              <p className="mb-6 text-base leading-relaxed text-body-color dark:text-body-color-dark">
                Point Navigator at your Tableau environment. In minutes, it does what would take a team weeks:
              </p>
              <p className="text-base font-semibold text-black dark:text-white">
                You already have the data. Navigator gives it a point of view.
              </p>
            </div>
          </div>

          {/* Right: feature points */}
          <div className="w-full px-4 lg:w-7/12">
            <div className="space-y-5">
              {navigatorPoints.map((point, i) => (
                <div
                  key={i}
                  className="flex gap-5 rounded-xl border border-stroke bg-white p-6 shadow-sm dark:border-strokedark dark:bg-gray-dark"
                >
                  <div className="mt-0.5 flex-shrink-0">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                      {i + 1}
                    </span>
                  </div>
                  <div>
                    <h3 className="mb-1 text-base font-bold text-black dark:text-white">
                      {point.title}
                    </h3>
                    <p className="text-base leading-relaxed text-body-color dark:text-body-color-dark">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MeetNavigator;
