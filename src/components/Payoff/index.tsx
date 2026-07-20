import AnimateOnScroll from "@/components/Common/AnimateOnScroll";
import Link from "next/link";

/* The Payoff — merges the former Capabilities and Outcome sections into one
   (per Website Change Request §6). Four points + closer, in the language of
   the Brand Guidelines' time-payoff tier (§4.4). */
const payoffs = [
  {
    stat: "→",
    label: "Faster decisions",
    body: "Intelligence arrives interpreted. The decision starts informed, not from a blank chart.",
  },
  {
    stat: "↑",
    label: "One shared narrative",
    body: "Everyone works from the same daily read, not competing interpretations or stale reports.",
  },
  {
    stat: "×2",
    label: "More from the BI you own",
    body: "Your Tableau investment becomes a decision engine, not a reporting archive.",
  },
  {
    stat: "↓",
    label: "Less time hunting",
    body: "Navigator does the reading and prioritizing, so leaders spend their time deciding.",
  },
];

const Payoff = () => {
  return (
    <section
      id="payoff"
      className="bg-gray-light py-16 dark:bg-bg-color-dark md:py-20 lg:py-28"
    >
      <div className="container">

        <AnimateOnScroll className="mx-auto mb-14 max-w-[600px] text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            The Payoff
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-black dark:text-white sm:text-4xl">
            Shorten the distance between
            <br />
            insight and action.
          </h2>
        </AnimateOnScroll>

        <div className="mx-auto max-w-[860px]">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {payoffs.map((o, i) => (
              <AnimateOnScroll key={i} delay={((i % 2) as 0 | 1)}>
                <div className="flex h-full gap-4 rounded-xl border border-stroke bg-white p-6 shadow-one dark:border-strokedark dark:bg-gray-dark">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-base font-bold text-primary">
                    {o.stat}
                  </div>
                  <div>
                    <h3 className="mb-1 text-base font-bold text-black dark:text-white">
                      {o.label}
                    </h3>
                    <p className="text-sm leading-relaxed text-body-color dark:text-body-color-dark">
                      {o.body}
                    </p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>

          <AnimateOnScroll className="mt-12 text-center">
            <p className="mb-6 text-base font-medium text-body-color dark:text-body-color-dark">
              The organizations that win won&apos;t have the best dashboards.{" "}
              <span className="font-bold text-black dark:text-white">
                They&apos;ll have the shortest distance between insight and action.
              </span>
            </p>
            <Link
              href="/#contact"
              className="inline-block rounded-xs bg-primary px-10 py-4 text-base font-semibold text-white shadow-btn duration-300 ease-in-out hover:bg-primary/85"
            >
              Request a Demo
            </Link>
          </AnimateOnScroll>
        </div>

      </div>
    </section>
  );
};

export default Payoff;
