import AnimateOnScroll from "@/components/Common/AnimateOnScroll";
import { ReactNode } from "react";

type Persona = {
  role: string;
  icon: ReactNode;
  headline: string;
  body: string;
  note?: string;
};

const personas: Persona[] = [
  {
    role: "For the Executive",
    icon: (
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
        <path d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14 14-6.268 14-14S23.732 2 16 2zm0 5a4 4 0 110 8 4 4 0 010-8zm0 20a10.89 10.89 0 01-8-3.49C8.08 21.37 12.05 20 16 20s7.92 1.37 8 3.51A10.89 10.89 0 0116 27z" fill="currentColor"/>
      </svg>
    ),
    headline: "See the state of the business in plain language.",
    body: "What&apos;s healthy, what&apos;s at risk, and what needs a decision today — before opening a single dashboard.",
    note: "Even if you&apos;ve never lived in the dashboards, Navigator is a two-minute read that meets you where you are.",
  },
  {
    role: "For Business & Operational Leaders",
    icon: (
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
        <path d="M4 6h24v4H4zm0 8h16v4H4zm0 8h20v4H4z" fill="currentColor"/>
      </svg>
    ),
    headline: "Know which lever to pull — and where.",
    body: "Navigator points to the specific team, region, or segment where your intervention changes the outcome.",
  },
];

const Testimonials = () => {
  return (
    <section className="dark:bg-bg-color-dark bg-gray-light relative z-10 py-16 md:py-20 lg:py-28">
      <div className="container">

        <AnimateOnScroll className="mx-auto mb-14 max-w-[600px] text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Who It&apos;s For
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-black dark:text-white sm:text-4xl">
            Intelligence tuned to every
            <br />
            level of leadership.
          </h2>
          <p className="mx-auto mt-4 max-w-[520px] text-base text-body-color dark:text-body-color-dark">
            One application, tuned to each decision-maker — executives get the
            headline; business and operational leaders get the specific lever to
            pull.
          </p>
        </AnimateOnScroll>

        <div className="mx-auto grid max-w-[820px] grid-cols-1 gap-6 md:grid-cols-2">
          {personas.map((p, i) => (
            <AnimateOnScroll key={i} delay={(i as 0 | 1)}>
              <div className="h-full rounded-xl border border-stroke bg-white p-7 shadow-one dark:border-strokedark dark:bg-gray-dark">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  {p.icon}
                </div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-body-color dark:text-body-color-dark">
                  {p.role}
                </p>
                <h3 className="mb-3 text-base font-bold text-black dark:text-white">
                  {p.headline}
                </h3>
                <p
                  className="text-sm leading-relaxed text-body-color dark:text-body-color-dark"
                  dangerouslySetInnerHTML={{ __html: p.body }}
                />
                {p.note && (
                  <p
                    className="mt-3 border-t border-stroke pt-3 text-sm italic leading-relaxed text-body-color dark:border-strokedark dark:text-body-color-dark"
                    dangerouslySetInnerHTML={{ __html: p.note }}
                  />
                )}
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        {/* Secondary audience — the Tableau Application Owner as co-buyer and
            gatekeeper (Brand Guidelines v3 §1.5 / §6.2). Framed as a complement,
            never a replacement. Kept visually subordinate to the two executive
            personas above. */}
        <AnimateOnScroll className="mx-auto mt-6 max-w-[820px]">
          <div className="flex items-start gap-4 rounded-xl border border-stroke bg-white/60 p-6 dark:border-strokedark dark:bg-gray-dark/50">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal/10 text-teal">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5" />
                <path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5" />
              </svg>
            </div>
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-teal">
                For the Tableau Application Owner
              </p>
              <p className="text-sm leading-relaxed text-body-color dark:text-body-color-dark">
                Navigator complements your Tableau environment — it never replaces
                it. A light-touch install (one access token, a thin activation
                assist) keeps IT effort minimal, with nothing to rebuild or
                maintain. It reads your data read-only into a secure, encrypted
                environment — turning the investment you already own into daily
                decisions for your leaders.
              </p>
            </div>
          </div>
        </AnimateOnScroll>

      </div>
    </section>
  );
};

export default Testimonials;
