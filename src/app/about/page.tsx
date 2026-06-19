import AboutSectionOne from "@/components/About/AboutSectionOne";
import AboutSectionTwo from "@/components/About/AboutSectionTwo";
import Breadcrumb from "@/components/Common/Breadcrumb";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Navigator — Executive Decision Intelligence by ZCLAP Inc.",
  description:
    "Navigator is a separate executive decision intelligence application that runs alongside your Tableau BI, delivering a daily briefing on what matters today for executives and operational leaders.",
};

const AboutPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="About Navigator"
        description="Navigator is executive decision intelligence — a separate application that runs alongside your BI and delivers a daily briefing telling leaders what matters today, why it matters, and what to do about it."
      />
      <AboutSectionOne />
      <AboutSectionTwo />
    </>
  );
};

export default AboutPage;
