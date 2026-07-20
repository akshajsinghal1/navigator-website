import Breadcrumb from "@/components/Common/Breadcrumb";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Navigator",
  description:
    "How Navigator handles data — a separate executive decision intelligence application that reads your Tableau data into its own secure, encrypted environment under enterprise-grade security and compliance.",
};

const sections = [
  {
    heading: "1. Who we are",
    body: [
      "Navigator is an executive decision intelligence application operated by Navigator. (“Navigator,” “we,” “us,” or “our”). Navigator is a separate application that runs alongside your existing business intelligence (BI) environment and delivers a daily briefing telling leaders what matters today, why it matters, and what to do about it.",
      "This Privacy Policy explains what information we collect, how we use and protect it, and the choices available to you. It applies to the Navigator application, the navigator marketing website, and related services (together, the “Services”).",
    ],
  },
  {
    heading: "2. The data Navigator works with",
    body: [
      "To produce a daily briefing, Navigator imports the metrics and source data it needs from the BI environment you connect (for example, your Tableau environment). This data is processed on your behalf as part of providing the Services.",
      "Navigator connects to your source environment on a read-only basis using your existing access tokens. It reads your data; it never modifies, rewrites, or deletes your source systems, reports, or workbooks.",
    ],
    bullets: [
      "Imported business data — the metrics, fields, and records Navigator needs to build your briefing.",
      "Account information — name, work email, organization, and role of the people you authorize to use Navigator.",
      "Connection credentials — the access tokens used to authenticate with your BI environment. Credentials are never exposed or stored in plain text.",
      "Usage data — log, device, and product-interaction data we use to operate, secure, and improve the Services.",
    ],
  },
  {
    heading: "3. How your data is stored and protected",
    body: [
      "Navigator is a cloud application. It reads the data it needs into its own secure, encrypted environment, protected by enterprise-grade security and compliance controls.",
      "All data is encrypted in transit and at rest. Access to production data is restricted to authorized personnel on a least-privilege basis, and Navigator inherits the access and permission model already configured in your source environment.",
    ],
  },
  {
    heading: "4. How we use information",
    body: [
      "We use the information described above to:",
    ],
    bullets: [
      "Provide the Services — generate and deliver your daily executive briefing, including predictive prioritization of the items that matter today.",
      "Authenticate and secure access for your authorized users.",
      "Operate, maintain, monitor, and improve the reliability and performance of the Services.",
      "Communicate with you about your account, support requests, and service updates.",
      "Comply with legal obligations and enforce our agreements.",
    ],
    after: [
      "We do not sell your data, and we do not use the business data you connect to train models for other customers or for advertising.",
    ],
  },
  {
    heading: "5. Sharing and disclosure",
    body: [
      "We share information only as needed to provide the Services and as described here:",
    ],
    bullets: [
      "Service providers / sub-processors — vetted vendors (for example, cloud hosting and infrastructure providers) who process data on our behalf under contractual confidentiality and security obligations.",
      "Within your organization — your authorized users and administrators, according to the permissions you configure.",
      "Legal and safety — where required by law, regulation, legal process, or to protect the rights, property, or safety of Navigator, our customers, or others.",
      "Business transfers — in connection with a merger, acquisition, or sale of assets, subject to the protections of this Policy.",
    ],
  },
  {
    heading: "6. Data retention",
    body: [
      "We retain imported business data for as long as your account is active or as needed to provide the Services, and we delete or de-identify it within a reasonable period after termination, unless a longer retention period is required by law. Because your briefing is rebuilt fresh each day from your latest source data, imported data is regularly refreshed.",
      "You may request deletion of your data at any time by contacting us using the details below.",
    ],
  },
  {
    heading: "7. Your rights and choices",
    body: [
      "Depending on your location, you may have rights to access, correct, export, restrict, or delete your personal information, and to object to certain processing. Where Navigator acts as a processor on behalf of a customer, we will direct individual requests to the relevant customer (the data controller) and support them in responding.",
      "To exercise any of these rights, contact us at the address below. We may need to verify your identity before acting on a request.",
    ],
  },
  {
    heading: "8. International data transfers",
    body: [
      "Navigator may process and store data in countries other than the one in which you are located. Where we transfer personal data across borders, we use appropriate safeguards consistent with applicable data-protection laws.",
    ],
  },
  {
    heading: "9. Cookies and the marketing website",
    body: [
      "Our marketing website may use cookies and similar technologies to remember your preferences (such as light or dark mode) and to understand how the site is used. You can control cookies through your browser settings. The Navigator application itself relies on essential cookies needed to keep you signed in and secure.",
    ],
  },
  {
    heading: "10. Children’s privacy",
    body: [
      "Navigator is a business product intended for organizations and is not directed to children. We do not knowingly collect personal information from anyone under 18.",
    ],
  },
  {
    heading: "11. Changes to this Policy",
    body: [
      "We may update this Privacy Policy from time to time. When we make material changes, we will update the “Last updated” date below and, where appropriate, notify you. Your continued use of the Services after an update means you accept the revised Policy.",
    ],
  },
  {
    heading: "12. Contact us",
    body: [
      "If you have questions about this Privacy Policy or how we handle data, contact Navigator. at hello@navigator.com.",
    ],
  },
];

const PrivacyPolicyPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="Privacy Policy"
        description="How Navigator collects, uses, and protects data in Navigator — a separate executive decision intelligence application that reads your Tableau data into its own secure, encrypted environment under enterprise-grade security and compliance."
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
                {s.after?.map((p, j) => (
                  <p
                    key={j}
                    className="mb-4 text-base leading-relaxed text-body-color dark:text-body-color-dark"
                  >
                    {p}
                  </p>
                ))}
              </div>
            ))}

          </div>
        </div>
      </section>
    </>
  );
};

export default PrivacyPolicyPage;
