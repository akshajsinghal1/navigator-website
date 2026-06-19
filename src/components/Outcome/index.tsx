import AnimateOnScroll from "@/components/Common/AnimateOnScroll";
import Link from "next/link";

const outcomes = [
  { stat: "→",  label: "Faster decisions",          body: "Intelligence arrives interpreted — the decision starts informed, not emotional." },
  { stat: "↑",  label: "Better alignment",           body: "Everyone works from the same narrative, not competing chart interpretations." },
  { stat: "×2", label: "Higher leverage from BI",    body: "The investment you&apos;ve already made becomes a decision engine, not a reporting archive." },
  { stat: "↓",  label: "Less time hunting",   body: "Navigator does the reading and prioritizing so leaders spend their time deciding, not digging through dashboards." },
];

const Outcome = () => {
  return (
    <section className="py-16 md:py-20 lg:py-28 bg-gray-light dark:bg-bg-color-dark">
      <div className="container">

        <AnimateOnScroll className="mx-auto mb-14 max-w-[600px] text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            The Outcome
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-black dark:text-white sm:text-4xl">
            Shorten the distance between
            <br />
            insight and execution.
          </h2>
        </AnimateOnScroll>

        <div className="mx-auto max-w-[860px]">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {outcomes.map((o, i) => (
              <AnimateOnScroll key={i} delay={((i % 2) as 0 | 1)}>
                <div className="flex h-full gap-4 rounded-xl border border-stroke bg-white p-6 shadow-one dark:border-strokedark dark:bg-gray-dark">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-base font-bold text-primary">
                    {o.stat}
                  </div>
                  <div>
                    <h3 className="mb-1 text-base font-bold text-black dark:text-white">
                      {o.label}
                    </h3>
                    <p
                      className="text-sm leading-relaxed text-body-color dark:text-body-color-dark"
                      dangerouslySetInnerHTML={{ __html: o.body }}
                    />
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

export default Outcome;
