import Breadcrumb from "@/components/Common/Breadcrumb";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Navigator",
  description:
    "The terms that govern your use of Navigator, a separate executive decision intelligence application operated by Navigator that runs alongside your existing BI environment.",
};

const sections = [
  {
    heading: "1. Agreement to these Terms",
    body: [
      "These Terms of Service (“Terms”) govern your access to and use of Navigator and related services (the “Services”) provided by Navigator (“Navigator,” “we,” “us,” or “our”). By accessing or using the Services, or by signing an order form or agreement that references these Terms, you agree to be bound by them on behalf of yourself and the organization you represent (“Customer” or “you”).",
      "If a separate written agreement between you and Navigator covers the Services, that agreement controls to the extent it conflicts with these Terms.",
    ],
  },
  {
    heading: "2. The Services",
    body: [
      "Navigator is a separate executive decision intelligence application that runs alongside your existing business intelligence (BI) environment. It reads the metrics and source data it needs into its own secure, encrypted environment under enterprise-grade security and compliance, and delivers a daily briefing to your authorized users — surfacing what matters today, why it matters, what to do about it, and predictive prioritization of what's heading your way.",
      "Navigator does not replace your dashboards or BI tools. It connects to your source environment on a read-only basis and never modifies your source systems, reports, or workbooks.",
    ],
  },
  {
    heading: "3. Accounts and access",
    body: [
      "You are responsible for configuring and safeguarding the accounts, access tokens, and credentials used with the Services, and for all activity that occurs under your accounts. You must promptly notify us of any unauthorized use. You are responsible for ensuring that the users you authorize comply with these Terms.",
    ],
  },
  {
    heading: "4. Customer data and your BI connection",
    body: [
      "“Customer Data” means the data Navigator imports from, or processes on the basis of, the BI environment you connect. As between the parties, you retain all right, title, and interest in your Customer Data.",
      "You grant Navigator a limited, non-exclusive license to access, import, host, and process Customer Data solely to provide and support the Services. You represent that you have the rights and permissions necessary to connect your BI environment and to authorize this processing. Our handling of Customer Data is described in our Privacy Policy.",
    ],
  },
  {
    heading: "5. Acceptable use",
    body: ["You agree not to, and not to permit any user to:"],
    bullets: [
      "Use the Services in violation of any applicable law or third-party rights.",
      "Reverse engineer, decompile, or attempt to derive the source code of the Services, except where permitted by law.",
      "Interfere with or disrupt the integrity or performance of the Services, or attempt to gain unauthorized access to them or related systems.",
      "Resell, sublicense, or provide the Services to third parties except as expressly permitted.",
      "Upload or connect data you are not authorized to share, or use the Services to store or transmit malicious code.",
    ],
  },
  {
    heading: "6. Intellectual property",
    body: [
      "The Services, including the Navigator application, software, models, and all related intellectual property, are and remain the property of Navigator and its licensors. Except for the rights expressly granted to you, no rights are transferred under these Terms. Any feedback you provide may be used by Navigator without restriction or obligation.",
    ],
  },
  {
    heading: "7. Fees",
    body: [
      "Fees for the Services, if any, are set out in the applicable order form or subscription plan. Unless stated otherwise, fees are non-refundable and exclusive of taxes, which are your responsibility. We may update pricing for future terms with reasonable notice.",
    ],
  },
  {
    heading: "8. Confidentiality",
    body: [
      "Each party may receive confidential information of the other. The receiving party will protect such information using reasonable care, use it only to perform under these Terms, and not disclose it except to personnel and contractors with a need to know who are bound by similar obligations. This section does not apply to information that is public through no fault of the receiving party or is independently developed.",
    ],
  },
  {
    heading: "9. Service availability",
    body: [
      "We work to keep the Services available and reliable but do not guarantee uninterrupted operation. We may perform maintenance, and we may modify or discontinue features from time to time. Where applicable, service-level commitments will be described in your order form or a separate service-level agreement.",
    ],
  },
  {
    heading: "10. Disclaimers",
    body: [
      "The Services provide decision support, including predictive prioritization, to help leaders focus on what matters. They do not constitute professional, legal, financial, or operational advice, and you remain responsible for the decisions you make. Except as expressly stated, the Services are provided “as is” and “as available,” and Navigator disclaims all implied warranties, including merchantability, fitness for a particular purpose, and non-infringement, to the fullest extent permitted by law.",
    ],
  },
  {
    heading: "11. Limitation of liability",
    body: [
      "To the maximum extent permitted by law, neither party will be liable for indirect, incidental, special, consequential, or punitive damages, or for lost profits or revenues. Each party’s total aggregate liability arising out of or related to the Services will not exceed the amounts paid or payable by you for the Services in the twelve months preceding the event giving rise to the claim. These limits do not apply to either party’s breach of confidentiality, infringement of the other’s intellectual property, or liability that cannot be limited by law.",
    ],
  },
  {
    heading: "12. Term and termination",
    body: [
      "These Terms apply for as long as you use the Services or as set out in your order form. Either party may terminate for material breach that remains uncured after reasonable written notice. Upon termination, your right to use the Services ends, and we will delete or de-identify Customer Data as described in our Privacy Policy, unless retention is required by law.",
    ],
  },
  {
    heading: "13. Governing law",
    body: [
      "These Terms are governed by the laws of the jurisdiction in which Navigator is incorporated, without regard to conflict-of-laws principles. The courts located there will have exclusive jurisdiction over disputes, except that either party may seek injunctive relief to protect its intellectual property or confidential information.",
    ],
  },
  {
    heading: "14. Changes to these Terms",
    body: [
      "We may update these Terms from time to time. When we make material changes, we will update the “Last updated” date below and, where appropriate, notify you. Your continued use of the Services after an update means you accept the revised Terms.",
    ],
  },
  {
    heading: "15. Contact us",
    body: [
      "Questions about these Terms can be sent to Navigator at hello@navigator.com.",
    ],
  },
];

const TermsOfServicePage = () => {
  return (
    <>
      <Breadcrumb
        pageName="Terms of Service"
        description="The terms that govern your use of Navigator, a separate executive decision intelligence application operated by Navigator that runs alongside your existing BI environment."
      />

      <section className="pb-16 pt-8 md:pb-20 lg:pb-28">
        <div className="container">
          <div className="mx-auto max-w-[820px]">
            <p className="mb-10 text-sm font-medium text-body-color dark:text-body-color-dark">
              Last updated: June 19, 2026
            </p>

            {sections.map((s, i) => (
              <div key={i} className="mb-9">
                <h2 className="mb-4 text-2xl font-bold text-black dark:text-white">
                  {s.heading}
                </h2>
                {s.body?.map((p, j) => (
                  <p
                    key={j}
                    className="mb-4 text-base leading-relaxed text-body-color dark:text-body-color-dark"
                  >
                    {p}
                  </p>
                ))}
                {s.bullets && (
                  <ul className="mb-4 list-disc space-y-2 pl-6">
                    {s.bullets.map((b, k) => (
                      <li
                        key={k}
                        className="text-base leading-relaxed text-body-color dark:text-body-color-dark"
                      >
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}


          </div>
        </div>
      </section>
    </>
  );
};

export default TermsOfServicePage;
