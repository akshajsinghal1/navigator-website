import AboutSectionOne from "@/components/About/AboutSectionOne";
import AboutSectionTwo from "@/components/About/AboutSectionTwo";
import Blog from "@/components/Blog";
import ScrollUp from "@/components/Common/ScrollUp";
import Contact from "@/components/Contact";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import MeetNavigator from "@/components/MeetNavigator";
import Outcome from "@/components/Outcome";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import Video from "@/components/Video";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Navigator — Embedded Decision Intelligence by ZCLAP Inc.",
  description:
    "Navigator turns your existing BI into an intelligence layer that tells leaders what's happening, what it means, and what to do next.",
};

export default function Home() {
  return (
    <>
      <ScrollUp />
      <Hero />
      <Features />
      <Video />
      <MeetNavigator />
      <AboutSectionOne />
      <AboutSectionTwo />
      <Testimonials />
      <Pricing />
      <Outcome />
      <Blog />
      <Contact />
    </>
  );
}
