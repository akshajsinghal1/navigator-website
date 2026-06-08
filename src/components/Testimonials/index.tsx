const personas = [
  {
    role: "For the Executive",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14 14-6.268 14-14S23.732 2 16 2zm0 5a4 4 0 110 8 4 4 0 010-8zm0 20a10.89 10.89 0 01-8-3.49C8.08 21.37 12.05 20 16 20s7.92 1.37 8 3.51A10.89 10.89 0 0116 27z" fill="currentColor"/>
      </svg>
    ),
    description:
      "Stop waiting for someone to interpret the dashboard. Open Navigator and see the state of the business in plain language — what's healthy, what's at risk, and what needs a decision today.",
  },
  {
    role: "For the Operational Leader",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 6h24v4H4zm0 8h16v4H4zm0 8h20v4H4z" fill="currentColor"/>
      </svg>
    ),
    description:
      "See the specific lever to pull. Which team, which facility, which segment. Navigator points to where intervention changes the outcome — not just that a number is red.",
  },
  {
    role: "For the Analyst",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 28V12l8-8 8 8v16H4zm14-2h4v-8l-4-4-4 4v8h4zm-8 0h4v-6H10v6z" fill="currentColor"/>
      </svg>
    ),
    description:
      "Skip weeks of dashboard-building. Navigator handles the construction so your team spends time on the questions that need human judgment, not the plumbing.",
  },
];

const Testimonials = () => {
  return (
    <section className="dark:bg-bg-color-dark bg-gray-light relative z-10 py-16 md:py-20 lg:py-28">
      <div className="container">
        <div className="mx-auto max-w-[760px] text-center mb-14">
          <h2 className="mb-4 text-3xl font-bold text-black dark:text-white sm:text-4xl">
            Intelligence tuned to every level of leadership.
          </h2>
          <p className="text-base text-body-color dark:text-body-color-dark sm:text-lg">
            Navigator adapts its output to who's looking — so everyone gets what they actually need.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {personas.map((persona, i) => (
            <div
              key={i}
              className="rounded-xl border border-stroke bg-white p-8 shadow-sm dark:border-strokedark dark:bg-gray-dark"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                {persona.icon}
              </div>
              <h3 className="mb-4 text-xl font-bold text-black dark:text-white">
                {persona.role}
              </h3>
              <p className="text-base leading-relaxed text-body-color dark:text-body-color-dark">
                {persona.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
