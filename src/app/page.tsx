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
    "Navigator connects to your existing Tableau environment and delivers a daily executive briefing — telling every leader what changed, why it matters, and what to do next.",
};

/**
 * Page section order (product-first experience):
 *
 *  1. Hero         — split layout: copy LEFT + product mockup RIGHT (above the fold)
 *  2. TrustStrip   — social proof / industry credibility strip
 *  3. Features     — the dashboard-to-decision gap (3 pain points)
 *  4. Testimonials — role-aware value: Executive / Ops Leader / Analyst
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
