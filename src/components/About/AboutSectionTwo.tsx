const AboutSectionTwo = () => {
  return (
    <section className="py-16 md:py-20 lg:py-28 bg-gray-light dark:bg-bg-color-dark">
      <div className="container">
        <div className="mx-auto max-w-[760px] text-center mb-14">
          <h2 className="mb-4 text-3xl font-bold text-black dark:text-white sm:text-4xl">
            Every dashboard shows you data.
          </h2>
          <p className="text-xl font-semibold text-primary">Navigator tells you the story.</p>
          <p className="mt-4 text-base text-body-color dark:text-body-color-dark sm:text-lg">
            Every morning — and every time your data meaningfully changes — Navigator generates an intelligence brief for each leader. Not a chart. A read on the situation.
          </p>
        </div>

        <div className="mx-auto max-w-[680px]">
          <div className="rounded-xl border border-stroke bg-white p-8 shadow-md dark:border-strokedark dark:bg-gray-dark">
            <div className="mb-4 flex items-center justify-between border-b border-stroke pb-4 dark:border-strokedark">
              <p className="text-sm font-semibold text-body-color dark:text-body-color-dark uppercase tracking-wide">
                Example Brief
              </p>
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                Operations — This Morning
              </span>
            </div>
            <p className="mb-6 text-base leading-relaxed text-body-color dark:text-body-color-dark">
              Occupancy dropped 4% overnight across three facilities, with Cardiology driving the decline. The staffing gap widened to -18% — Thursday's on-call shortage is the likely cause. Predicted occupancy for tomorrow remains within safe range, but Westside is trending toward capacity risk.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <span className="font-medium text-black dark:text-white">
                Signal: <span className="text-orange-500">Elevated</span>
              </span>
              <span className="text-body-color dark:text-body-color-dark">·</span>
              <span className="font-medium text-black dark:text-white">
                Owner: <span className="text-primary">Facility Operations</span>
              </span>
            </div>
          </div>

          <p className="mt-8 text-center text-base text-body-color dark:text-body-color-dark">
            That narrative is grounded in your real numbers, refreshed continuously, and written for the person reading it. The CFO sees business impact. The operations manager sees the lever to pull. The analyst sees the underlying pattern.
          </p>
          <p className="mt-4 text-center text-base font-semibold text-black dark:text-white">
            This is the difference between seeing the data and acting on it.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSectionTwo;
