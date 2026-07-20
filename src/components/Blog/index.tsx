"use client";
import { useState } from "react";

const faqData = [
    {
        question: "Do we have to replace our existing dashboards?",
        answer: "No. Navigator is a separate application that runs alongside your existing Tableau environment — nothing is migrated, rebuilt, or replaced. It reads your data and turns it into a daily executive briefing, making the BI investment you already have more valuable."
    },
    {
        question: "How long does setup take?",
        answer: "The configuration is minutes, not months. Installation is initiated by an executive, and the only step required of IT is creating a Tableau access token. Navigator then connects, imports your metrics and data into its own secure environment, interprets them, and assembles each persona's daily briefing automatically — no IT project, no dashboards to build. The main variable in timing is your own information-security review of a new data connection, which is a standard step we support directly."
    },
    {
        question: "Does it work with any workbook?",
        answer: "Yes. Navigator reads whatever structure your Tableau data has and builds the intelligence around it — using your existing KPIs, their metadata, and the industry you select at setup. Nothing is hardcoded to a specific schema or industry."
    },
    {
        question: "How current is the intelligence?",
        answer: "Navigator delivers a fresh briefing each day, rebuilt from your latest Tableau data. It's a daily decision briefing, not a real-time monitor — you start each morning with what matters now and what's trending toward a problem, with no dashboards to watch."
    },
    {
        question: "What makes this different from our BI tool's AI features?",
        answer: "Most BI AI answers questions you type. Navigator works proactively: it reads your existing metrics, prioritizes what matters today — including what looks fine now but is heading for trouble — explains why each item matters, and recommends what to do, before you ask. And it's a separate executive application, not another feature bolted onto the BI tool."
    },
    {
        question: "Who is it built for?",
        answer: "Decision-makers — C-suite executives and business leaders — at organizations that have invested in BI but whose leaders still can't quickly see what needs their attention. Wherever there's a gap between insight and action, Navigator is built to close it."
    },
    {
        question: "I own our Tableau environment — what does Navigator require from us?",
        answer: "Not much on the build side. It's a light-touch install: one step for IT — issuing a Tableau access token — plus a thin activation assist. There's nothing to migrate, rebuild, or maintain. Navigator connects read-only, imports what it needs into its own secure, encrypted environment protected by enterprise-grade security and compliance, and inherits the access model you already trust. Plan for your standard information-security review of the data connection — a normal, expected step we support directly."
    },
    {
        question: "Does Navigator replace or change our Tableau setup?",
        answer: "No. Navigator complements Tableau — it runs alongside your existing environment and never modifies your source systems, reports, or workbooks. For the team that owns Tableau, it makes the investment you've already made more valuable by turning it into daily decisions for leaders, with no added operational burden."
    }
];

const securityPoints = [
  "Secure by design — Navigator reads the metrics and source data it needs into its own protected environment, encrypted in transit and at rest, under enterprise-grade security and compliance.",
  "Read-only at the source — Navigator authenticates with your existing Tableau access token and reads your data without ever modifying your source systems, reports, or workbooks.",
  "Credential-secure — Authentication uses your existing secure access tokens; credentials are never exposed or stored in plain text.",
  "Your governance, inherited — Navigator respects the access and permission model you already trust.",
];

const Blog = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      {/* Security Section */}
      <section
        id="security"
        className="bg-gray-light dark:bg-bg-color-dark py-16 md:py-20 lg:py-28"
      >
        <div className="container">
          <div className="mx-auto max-w-[760px]">
            <div className="text-center mb-10">
              <h2 className="mb-4 text-3xl font-bold text-black dark:text-white sm:text-4xl">
                Enterprise-grade security and compliance.
              </h2>
              <p className="text-base text-body-color dark:text-body-color-dark sm:text-lg">
                Built for the enterprise from the ground up.
              </p>
            </div>
            <div className="space-y-4">
              {securityPoints.map((point, i) => (
                <div
                  key={i}
                  className="flex gap-4 rounded-xl border border-stroke bg-white p-5 dark:border-strokedark dark:bg-gray-dark"
                >
                  <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <svg width="12" height="10" viewBox="0 0 16 13" className="fill-current">
                      <path d="M5.8535 12.6631C5.65824 12.8584 5.34166 12.8584 5.1464 12.6631L0.678505 8.1952C0.483242 7.99994 0.483242 7.68336 0.678505 7.4881L2.32921 5.83739C2.52467 5.64193 2.84166 5.64216 3.03684 5.83791L5.14622 7.95354C5.34147 8.14936 5.65859 8.14952 5.85403 7.95388L13.3797 0.420561C13.575 0.22513 13.8917 0.225051 14.087 0.420383L15.7381 2.07143C15.9333 2.26669 15.9333 2.58327 15.7381 2.77854L5.8535 12.6631Z" />
                    </svg>
                  </span>
                  <p className="text-base text-body-color dark:text-body-color-dark">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 md:py-20 lg:py-28">
        <div className="container">
          <div className="mx-auto max-w-[760px]">
            <div className="text-center mb-12">
              <h2 className="mb-4 text-3xl font-bold text-black dark:text-white sm:text-4xl">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="space-y-4">
              {faqData.map((item, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-stroke bg-white dark:border-strokedark dark:bg-gray-dark overflow-hidden"
                >
                  <button
                    className="flex w-full items-center justify-between px-6 py-5 text-left"
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  >
                    <span className="text-base font-semibold text-black dark:text-white pr-4">
                      {item.question}
                    </span>
                    <span className={`flex-shrink-0 text-primary transition-transform duration-200 ${openIndex === i ? "rotate-45" : ""}`}>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                    </span>
                  </button>
                  {openIndex === i && (
                    <div className="px-6 pb-5">
                      <p className="text-base leading-relaxed text-body-color dark:text-body-color-dark">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;
