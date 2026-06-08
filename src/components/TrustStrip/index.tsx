/**
 * TrustStrip
 *
 * Social-proof / credibility band displayed directly below the Hero.
 * Uses text-based industry indicators — easy to replace with real
 * customer logos later by swapping the `industries` array for <Image> elements.
 */

const industries = [
  "Healthcare",
  "Manufacturing",
  "Retail & Distribution",
  "Financial Services",
  "Enterprise Operations",
];

const TrustStrip = () => {
  return (
    <section className="border-y border-stroke bg-white py-5 dark:border-strokedark dark:bg-gray-dark">
      <div className="container">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">

          {/* Label */}
          <p className="shrink-0 text-xs font-semibold uppercase tracking-widest text-body-color dark:text-body-color-dark">
            Trusted by data-driven teams in
          </p>

          {/* Industry pills — replace with <Image> logos when available */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-end">
            {industries.map((ind, i) => (
              <span
                key={i}
                className="rounded-full border border-stroke bg-gray-light px-3 py-1.5 text-xs font-medium text-body-color transition-colors duration-200 hover:border-primary hover:text-primary dark:border-strokedark dark:bg-bg-color-dark dark:text-body-color-dark dark:hover:border-primary dark:hover:text-primary"
              >
                {ind}
              </span>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default TrustStrip;
