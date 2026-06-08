const Features = () => {
  return (
    <>
      <section id="problem" className="py-16 md:py-20 lg:py-28 bg-gray-light dark:bg-bg-color-dark">
        <div className="container">
          <div className="mx-auto max-w-[800px] text-center mb-16">
            <h2 className="mb-4 text-3xl font-bold text-black dark:text-white sm:text-4xl">
              Most organizations are not lacking data.
            </h2>
            <p className="text-lg text-body-color dark:text-body-color-dark">
              They are drowning in visibility. Dashboards everywhere. Metrics updated in real time. And yet, inside leadership meetings, an uncomfortable pattern still exists:
            </p>
            <p className="mt-4 text-xl font-semibold text-black dark:text-white">
              Critical decisions are rarely driven by dashboards.
            </p>
            <p className="mt-2 text-base text-body-color dark:text-body-color-dark">
              They are driven by urgency, experience, internal alignment, executive intuition — and the loudest interpretation in the room. The dashboard enters the conversation later. As validation, not direction.
            </p>
          </div>

          <div className="mx-auto max-w-[720px]">
            <p className="mb-6 text-center text-lg font-medium text-body-color dark:text-body-color-dark">
              A dashboard answers one question. Leaders need four.
            </p>
            <div className="overflow-hidden rounded-xl border border-stroke dark:border-strokedark">
              <div className="grid grid-cols-2">
                <div className="border-b border-r border-stroke bg-primary/5 px-6 py-4 dark:border-strokedark">
                  <p className="text-sm font-semibold uppercase tracking-wide text-body-color dark:text-body-color-dark">A dashboard tells you</p>
                </div>
                <div className="border-b border-stroke bg-primary/10 px-6 py-4 dark:border-strokedark">
                  <p className="text-sm font-semibold uppercase tracking-wide text-primary">A leader needs to know</p>
                </div>
                {[
                  ["What is happening?", "What should happen next?"],
                  ["", "How urgent is this?"],
                  ["", "Who owns the response?"],
                  ["", "What is the likely business impact?"],
                ].map(([left, right], i) => (
                  <div key={i} className="contents">
                    <div className={`border-r border-stroke px-6 py-4 dark:border-strokedark ${i < 3 ? "border-b" : ""}`}>
                      {left && <p className="text-base text-black dark:text-white">{left}</p>}
                    </div>
                    <div className={`border-stroke px-6 py-4 dark:border-strokedark ${i < 3 ? "border-b" : ""}`}>
                      <p className="text-base text-black dark:text-white">{right}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-8 text-center text-base text-body-color dark:text-body-color-dark">
              That gap — between visibility and action — is where most data strategies quietly lose momentum.{" "}
              <span className="font-semibold text-black dark:text-white">The bottleneck was never data. It's decision velocity.</span>
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Features;
