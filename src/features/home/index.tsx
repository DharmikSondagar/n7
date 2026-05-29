import React from "react";

import SiteFooter from "@/components/layout/footer/site-footer";
import Navbar from "@/components/layout/navbar/index";

import CaseStudiesSection from "./case-studies-section";
import CoreBankingSection from "./components/core-banking-section/core-banking-section";
import PaperlessCB7Section from "./components/paper-less-section/paper-less-cb7-section";
import SolutionsSection from "./components/solutions-section/solutions-section";
import WhatYouWillGetSection from "./components/what-you-will-get-section/what-you-will-get-section";
import DigitalBankingSection from "./digital-banking-section";
import HeroSection from "./hero-section";
import InsightsSection from "./insights-section";
import MarqueeSection from "./marquee-section";
import PaperlessCtaSection from "./paperless-cta-section";

export default function HomePageView() {
  return (
    <div className="min-h-screen bg-[#01080e]">
      <Navbar />
      <HeroSection />
      <SolutionsSection />
      <CoreBankingSection />
      <WhatYouWillGetSection />
      <PaperlessCB7Section />
      <MarqueeSection />
      <DigitalBankingSection />
      <CaseStudiesSection />
      <PaperlessCtaSection />
      <InsightsSection />
      <SiteFooter />
    </div>
  );
}
