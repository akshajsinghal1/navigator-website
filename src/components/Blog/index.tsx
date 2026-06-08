"use client";
import { useState } from "react";

const faqData = [
  {
    question: "Do we have to replace our existing dashboards?",
    answer:
      "No. Navigator works on top of your existing Tableau environment. Nothing gets migrated or rebuilt. It makes what you already have more valuable.",
  },
  {
    question: "How long does setup take?",
    answer:
      "From connection to a working multi-persona intelligence platform is typically minutes, not months. Navigator does the construction automatically.",
  },
  {
    question: "Does it work with any workbook?",
    answer:
      "Yes. Navigator is workbook-agnostic — it reads whatever structure your data has and builds intelligence around it. Nothing is hardcoded to a specific industry or schema.",
  },
  {
    question: "How current is the intelligence?",
    answer:
      "Navigator monitors your data continuously and regenerates its briefs whenever your data meaningfully changes — so the decision layer is always current.",
  },
  {
    question: "What makes this different from our BI tool's AI features?",
    answer:
      "Most BI AI answers questions you type. Navigator proactively designs the metrics, builds the dashboards, writes the interpretation, and tells you what needs attention — before you ask.",
  },
  {
    question: "Who is it built for?",
    answer:
      "Any organization that has invested in BI but still finds decisions outpacing their dashboards. If there's distance between your insight and your action, Navigator is built to close it.",
  },
];

const securityPoints = [
  "Reads, never rewrites — Navigator connects to your existing environment as a read layer. It never modifies your source systems, reports, or data.",
  "Credential-secure — authentication uses your existing secure access tokens. Credentials are never exposed or stored in plain text.",
  "Privacy-first by design — sensitive data stays within your environment's trust boundary.",
  "Built on your existing governance — Navigator inherits the access and permission model you already trust.",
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
                Your data stays yours.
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
