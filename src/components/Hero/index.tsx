import Link from "next/link";
import BriefingDate from "@/components/Common/BriefingDate";

/* ─────────────────────────────────────────────────────────
   Navigator Duo Horizon mark (inline, for the briefing header)
   Brand Guidelines §5.2 — the mark anchors the briefing header;
   the signal trio is reserved for metric state on the rows below.
───────────────────────────────────────────────────────── */
const DuoMark = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
    <line x1="6" y1="27" x2="34" y2="27" stroke="#EAF1F6" strokeWidth="2" strokeLinecap="round" />
    <circle cx="14" cy="27" r="3.6" fill="#3FB6A8" />
    <circle cx="27" cy="14" r="6" fill="none" stroke="#3FB6A8" strokeWidth="2" />
    <circle cx="27" cy="14" r="2.8" fill="#1E6FD9" />
  </svg>
);

/* Check icon for trust badges */
const CheckMark = () => (
  <svg width="12" height="10" viewBox="0 0 16 13" className="shrink-0 fill-[#3FB6A8]">
    <path d="M5.8535 12.6631C5.65824 12.8584 5.34166 12.8584 5.1464 12.6631L0.678505 8.1952C0.483242 7.99994 0.483242 7.68336 0.678505 7.4881L2.32921 5.83739C2.52467 5.64193 2.84166 5.64216 3.03684 5.83791L5.14622 7.95354C5.34147 8.14936 5.65859 8.14952 5.85403 7.95388L13.3797 0.420561C13.575 0.22513 13.8917 0.225051 14.087 0.420383L15.7381 2.07143C15.9333 2.26669 15.9333 2.58327 15.7381 2.77854L5.8535 12.6631Z" />
  </svg>
);

/* ─────────────────────────────────────────────────────────
   Ranked-priority rows — modeled directly on the Brand
   Guidelines' own "Sample application" briefing reference:
   one metric-state dot + title + a single line with the action
   woven in. No chips, ranks, or counters — restraint (§5.1).
   The red/amber/green trio appears ONLY here, as metric state.
───────────────────────────────────────────────────────── */
type Priority = { state: "red" | "amber" | "green"; title: string; line: string };

const stateColor: Record<Priority["state"], string> = {
  red: "#D14B4B",
  amber: "#E8A33D",
  green: "#3B9E6A",
};

const priorities: Priority[] = [
  {
    state: "red",
    title: "Cash runway slipping",
    line: "Forecast shows a 6-week gap by Q3 — review spend today.",
  },
  {
    state: "amber",
    title: "West region pipeline cooling",
    line: "Trend predicts a miss next month — worth a check-in now.",
  },
  {
    state: "green",
    title: "Renewal closed ahead of plan",
    line: "Largest account renewed early — no action needed.",
  },
];

const Hero = () => {
  return (
    <section
      id="home"
      className="relative z-10 overflow-hidden bg-white pb-12 pt-[100px] dark:bg-gray-dark md:pt-[120px] lg:pb-0 xl:pt-[150px]"
    >
      <div className="container">
        <div className="-mx-4 flex flex-wrap items-center">
          {/* ══════════════ Left column — copy ══════════════ */}
          <div className="w-full px-4 lg:w-5/12">
            <div className="pb-12 lg:pb-24 lg:pr-6">
              {/* Eyebrow — the category */}
              <p className="hero-animate hero-delay-1 mb-5 inline-flex items-center gap-2 rounded-full border border-stroke bg-mist/60 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-navy dark:border-strokedark dark:bg-white/5 dark:text-body-color-dark">
                <span className="h-1.5 w-1.5 rounded-full bg-teal" />
                Executive Decision Intelligence · by ZCLAP
              </p>

              {/* Headline — primary tagline (Brand Guidelines §4.1) */}
              <h1 className="hero-animate hero-delay-2 mb-5 text-[3rem] font-bold leading-[1.05] tracking-tight text-black dark:text-white sm:text-[3.5rem]">
                Straight to the point.
              </h1>

              {/* Subhead — the descriptor (Brand Guidelines §4.3) */}
              <p className="hero-animate hero-delay-3 mb-4 text-base leading-relaxed text-body-color dark:text-body-color-dark sm:text-lg">
                Every morning, Navigator finds the decisions buried in your
                Tableau dashboards and gives each leader{" "}
                <span className="font-semibold text-black dark:text-white">
                  what matters today, why it matters, and what to do about it.
                </span>
              </p>

              {/* Support line (no "about to turn" framing, per §6.2) */}
              <p className="hero-animate hero-delay-3 mb-4 text-base leading-relaxed text-body-color dark:text-body-color-dark">
                Some are already off track; others are heading for trouble while
                there&apos;s still time to act.
              </p>

              {/* Kicker — the promise line (Brand Guidelines §4.2) */}
              <p className="hero-animate hero-delay-3 mb-8 text-sm font-semibold uppercase tracking-widest text-navy dark:text-teal">
                Simply decisive.
              </p>

              {/* CTAs */}
              <div className="hero-animate hero-delay-4 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-4 text-base font-semibold text-white shadow-btn duration-300 ease-in-out hover:bg-navy hover:shadow-btn-hover"
                >
                  Request a Demo
                </Link>
                <Link
                  href="/#how-it-works"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-stroke bg-white px-8 py-4 text-base font-semibold text-navy duration-300 ease-in-out hover:border-primary hover:text-primary dark:border-strokedark dark:bg-white/5 dark:text-white dark:hover:border-primary"
                >
                  See how it works
                </Link>
              </div>

              {/* Trust badges — accurate, per Brand Guidelines §6.2 */}
              <div className="hero-animate hero-delay-5 mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-body-color dark:text-body-color-dark">
                {[
                  "Runs alongside Tableau",
                  "Light-Touch install",
                  "Enterprise-grade security",
                ].map((t, i) => (
                  <span key={i} className="flex items-center gap-1.5">
                    <CheckMark />
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ══════════════ Right column — briefing card ══════════════ */}
          <div className="w-full px-4 lg:w-7/12">
            <div className="hero-animate hero-delay-3 relative">
              {/* Ambient glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-8 -z-10 rounded-3xl"
                style={{
                  background:
                    "radial-gradient(ellipse at 55% 40%, rgba(30,111,217,0.14) 0%, rgba(63,182,168,0.09) 35%, transparent 70%)",
                  filter: "blur(30px)",
                }}
              />

              <div className="mockup-3d mockup-shadow overflow-hidden rounded-2xl border border-stroke dark:border-strokedark">
                {/* Briefing header — navy strip, Duo mark + date + user */}
                <div className="flex items-center justify-between gap-3 bg-navy px-5 py-4 sm:px-7 sm:py-5">
                  <div className="flex items-center gap-2.5">
                    <DuoMark className="h-6 w-6 sm:h-7 sm:w-7" />
                    <span className="text-sm font-bold tracking-[0.2em] text-white sm:text-base">
                      NAVIGATOR
                    </span>
                  </div>
                  <div className="flex items-center gap-3 sm:gap-4">
                    <BriefingDate className="hidden text-sm font-medium text-white/55 md:inline" />
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1E6FD9] text-xs font-semibold leading-none text-white ring-2 ring-white/20"
                      title="Richard Cramer"
                      aria-label="Richard Cramer"
                    >
                      RC
                    </span>
                  </div>
                </div>

                {/* App content */}
                <div className="bg-white px-5 pb-6 pt-7 dark:bg-[#0e2735] sm:px-7 sm:pb-8 sm:pt-9">
                  {/* Title */}
                  <h3 className="text-xl font-bold tracking-tight text-navy dark:text-white sm:text-2xl">
                    Today&apos;s priorities
                  </h3>
                  <p className="mb-6 mt-2 text-sm text-body-color dark:text-body-color-dark sm:mb-7">
                    Three items need a decision today.
                  </p>

                  {/* Priority rows */}
                  <div className="space-y-3 sm:space-y-3.5">
                    {priorities.map((p, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-4 rounded-xl border border-stroke bg-white px-4 py-4 transition-colors duration-200 hover:border-[#c4d2dd] dark:border-strokedark dark:bg-[#0b2230] dark:hover:border-white/15 sm:gap-5 sm:px-5"
                      >
                        {/* Metric state dot — the ONLY use of the signal trio */}
                        <span
                          className="mt-[7px] h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{
                            backgroundColor: stateColor[p.state],
                            boxShadow: `0 0 0 4px ${stateColor[p.state]}22`,
                          }}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-[15px] font-bold leading-snug text-navy dark:text-white sm:text-base">
                            {p.title}
                          </p>
                          <p className="mt-1 text-sm leading-relaxed text-body-color dark:text-body-color-dark">
                            {p.line}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
