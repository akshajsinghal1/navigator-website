import AboutSectionOne from "@/components/About/AboutSectionOne";
import Blog from "@/components/Blog";
import ScrollUp from "@/components/Common/ScrollUp";
import Contact from "@/components/Contact";
import DailyBriefingPreview from "@/components/DailyBriefingPreview";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import Outcome from "@/components/Outcome";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Navigator — Daily Executive Briefing by ZCLAP Inc.",
  description:
    "Navigator connects to your existing Tableau environment and delivers a daily executive briefing — telling every leader what changed, why it matters, and what to do next.",
};

export default function Home() {
  return (
    <>
      <ScrollUp />
      <Hero />
      <DailyBriefingPreview />
      <Features />
      <Testimonials />
      <Pricing />
      <AboutSectionOne />
      <Outcome />
      <Blog />
      <Contact />
    </>
  );
}
