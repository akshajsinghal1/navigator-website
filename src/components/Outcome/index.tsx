const outcomes = [
  {
    title: "Faster decisions.",
    description:
      "Intelligence arrives interpreted and in context — so the decision starts informed, not emotional.",
  },
  {
    title: "Better alignment.",
    description:
      "Everyone works from the same narrative, not competing interpretations of the same chart.",
  },
  {
    title: "Higher leverage from existing data.",
    description:
      "The BI you've already paid for becomes a decision engine, not a reporting archive.",
  },
  {
    title: "Less analytical overhead.",
    description:
      "Navigator does the construction and the continuous interpretation, freeing your people for judgment.",
  },
];

const Outcome = () => {
  return (
    <section className="py-16 md:py-20 lg:py-28 bg-gray-light dark:bg-bg-color-dark">
      <div className="container">
        <div className="mx-auto max-w-[760px] text-center mb-14">
          <h2 className="mb-4 text-3xl font-bold text-black dark:text-white sm:text-4xl">
            Shorten the distance between insight and execution.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {outcomes.map((outcome, i) => (
            <div
              key={i}
              className="rounded-xl border border-stroke bg-white p-7 shadow-sm dark:border-strokedark dark:bg-gray-dark"
            >
              <h3 className="mb-3 text-xl font-bold text-black dark:text-white">
                {outcome.title}
              </h3>
              <p className="text-base leading-relaxed text-body-color dark:text-body-color-dark">
                {outcome.description}
              </p>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-12 max-w-[680px] text-center text-base text-body-color dark:text-body-color-dark">
          The organizations that win in the next decade won't have the best dashboards.{" "}
          <span className="font-semibold text-black dark:text-white">
            They'll have the shortest distance between insight and action. Navigator closes that distance.
          </span>
        </p>
      </div>
    </section>
  );
};

export default Outcome;
