import Blog from "@/components/Blog";
import ScrollUp from "@/components/Common/ScrollUp";
import Contact from "@/components/Contact";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Outcome from "@/components/Outcome";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import TrustStrip from "@/components/TrustStrip";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Navigator — Executive Decision Intelligence",
  description:
    "Navigator is a separate executive decision intelligence application that runs alongside your Tableau BI — delivering a daily briefing that tells every leader what matters today, why it matters, and what to do about it, with predictive prioritization of the risks heading their way.",
};

/**
 * Page section order (executive narrative — what matters today → why → what next):
 *
 *  1. Hero          — tagline + ranked-priority briefing card (above the fold)
 *  2. TrustStrip    — industry credibility strip
 *  3. Features      — the problem: dashboards, no direction (analysis paralysis)
 *  4. HowItWorks    — Zero-Touch Install → prioritize → daily briefing
 *  5. Testimonials  — who it's for: Executive / Operational Leader
 *  6. Pricing       — core capabilities
 *  7. Outcome       — outcomes + mid-page CTA
 *  8. Blog          — enterprise security + FAQ
 *  9. Contact       — full-bleed primary CTA
 */
export default function Home() {
  return (
    <>
      <ScrollUp />
      <Hero />
      <TrustStrip />
      <Features />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <Outcome />
      <Blog />
      <Contact />
    </>
  );
}
