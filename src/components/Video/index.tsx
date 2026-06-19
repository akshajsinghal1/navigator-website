const shiftItems = [
  {
    from: "Passive reporting",
    to: "Active decision support",
  },
  {
    from: "Dashboards people visit",
    to: "Intelligence delivered in context",
  },
  {
    from: "Analytics after action",
    to: "Insight before action",
  },
];

export default function Video() {
  return (
    <>
      <section className="relative z-10 py-16 md:py-20 lg:py-28">
        <div className="container">
          <div className="mx-auto max-w-[800px] text-center mb-14">
            <h2 className="mb-4 text-3xl font-bold text-black dark:text-white sm:text-4xl">
              The future of analytics is not better dashboards.
            </h2>
            <p className="mb-4 text-xl font-semibold text-primary">
              It's executive decision intelligence.
            </p>
            <p className="text-base text-body-color dark:text-body-color-dark sm:text-lg">
              Organizations don't gain advantage from information alone. They gain advantage from how quickly they interpret signals, how confidently they align decisions, and how effectively they execute responses.
            </p>
            <p className="mt-6 text-base text-body-color dark:text-body-color-dark">
              The winners in the next decade won't be the companies with the most data.{" "}
              <span className="font-semibold text-black dark:text-white">
                They'll be the ones with the shortest distance between insight and action.
              </span>
            </p>
          </div>

          <div className="mx-auto max-w-[680px]">
            <p className="mb-6 text-center text-sm font-semibold uppercase tracking-widest text-body-color dark:text-body-color-dark">
              The Model Shift
            </p>
            <div className="space-y-4">
              {shiftItems.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 rounded-xl border border-stroke bg-white p-5 dark:border-strokedark dark:bg-gray-dark"
                >
                  <div className="flex-1 text-right">
                    <span className="text-base text-body-color dark:text-body-color-dark line-through">
                      {item.from}
                    </span>
                  </div>
                  <div className="flex-shrink-0">
                    <span className="text-primary text-xl font-bold">→</span>
                  </div>
                  <div className="flex-1">
                    <span className="text-base font-semibold text-black dark:text-white">
                      {item.to}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-8 text-center text-base text-body-color dark:text-body-color-dark">
              Navigator is how you make that shift — without throwing away what you've already built.
            </p>
          </div>
        </div>

        <div className="absolute right-0 bottom-0 left-0 z-[-1] h-full w-full bg-[url(/images/video/shape.svg)] bg-cover bg-center bg-no-repeat opacity-30" />
      </section>
    </>
  );
}
