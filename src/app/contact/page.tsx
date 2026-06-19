import Breadcrumb from "@/components/Common/Breadcrumb";
import Contact from "@/components/Contact";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Page | Navigator by ZCLAP Inc.",
  description: "This is Contact Page for Navigator",
  // other metadata
};

const ContactPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="Contact Page"
        description="Talk to the Navigator team about running a daily executive briefing alongside your existing Tableau environment."
      />

      <Contact />
    </>
  );
};

export default ContactPage;
