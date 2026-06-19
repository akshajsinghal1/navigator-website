import Blog from "@/components/Blog";
import ScrollUp from "@/components/Common/ScrollUp";
import Contact from "@/components/Contact";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import Outcome from "@/components/Outcome";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import TrustStrip from "@/components/TrustStrip";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Navigator — Daily Executive Briefing by ZCLAP Inc.",
  description:
    "Navigator is a separate executive decision intelligence application that runs alongside your Tableau BI — delivering a daily briefing that tells every leader what matters today, why it matters, and what to do about it, with predictive prioritization of the risks heading their way.",
};

/**
 * Page section order (product-first experience):
 *
 *  1. Hero         — split layout: copy LEFT + product mockup RIGHT (above the fold)
 *  2. TrustStrip   — social proof / industry credibility strip
 *  3. Features     — the dashboard-to-decision gap (3 pain points)
 *  4. Testimonials — role-aware value: Executive / Operational Leader
 *  5. Pricing      — 4 core capabilities
 *  6. Outcome      — WHY outcomes + mid-page CTA
 *  7. Blog         — Enterprise security + FAQ
 *  8. Contact      — full-bleed primary CTA section
 */
export default function Home() {
  return (
    <>
      <ScrollUp />
      <Hero />
      <TrustStrip />
      <Features />
      <Testimonials />
      <Pricing />
      <Outcome />
      <Blog />
      <Contact />
    </>
  );
}
