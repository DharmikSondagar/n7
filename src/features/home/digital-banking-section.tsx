"use client";

import Button from "@mui/material/Button";
import Image from "next/image";

import { cn } from "@/utils";

import { FeatureChecklist } from "./components/digital-banking-section/feature-checklist";
import { LearnMoreLink } from "./components/digital-banking-section/learn-more-link";
import { PhoneMockup } from "./components/digital-banking-section/phone-mockup";
import {
  CtaCardBackground,
  SectionBackground,
} from "./components/digital-banking-section/section-background";

const featureRows = [
  {
    id: "compliance",
    title: "Fully compliant with regulatory requirement",
    description:
      "The governance of risk management with regulations is achieved by our risk management framework that is fully integrated to work with digital bank's operational-risk protocols and procedures.",
    items: [
      "Pre-integrated Security System",
      "Fully Compliant With Regulatory Requirement",
      "Digitally Connected Core",
    ],
    screenSrc: "/images/home-page/digital-banking/screen-1.png",
    screenAlt:
      "N7 mobile banking dashboard showing account balance and recent activity",
    phonePosition: "left" as const,
  },
  {
    id: "legacy",
    title: "No legacy IT systems",
    description:
      "Our Digital Banking solution and multilayered approach help financial institutions take advantage of digital transformation by ensuring customer trust and regulatory compliance.",
    items: [
      "Adaptive & Intelligent API monetization",
      "Ambient User Experience",
      "Cloud-native With lower TCO",
    ],
    screenSrc: "/images/home-page/digital-banking/screen-2.png",
    screenAlt: "N7 mobile banking analytics screen with monthly spending chart",
    phonePosition: "right" as const,
  },
  {
    id: "branches",
    title: "No traditional branches",
    description:
      "Our Digital Banking out-of-the-box helps you to accelerate innovation while reducing risks and optimising operational costs for a seamless branchless experience.",
    items: [
      "Branchless & Paperless Banking",
      "Digital Transformation Capability",
      "Optimized, Adoptable and Scalable",
    ],
    screenSrc: "/images/home-page/digital-banking/screen-3.png",
    screenAlt: "N7 mobile banking profile settings screen",
    phonePosition: "left" as const,
  },
];

type FeatureRowProps = (typeof featureRows)[number];

function FeatureRow({
  title,
  description,
  items,
  screenSrc,
  screenAlt,
  phonePosition,
}: FeatureRowProps) {
  const content = (
    <div className="flex max-w-[16.875rem] flex-col gap-[2.6875rem] lg:max-w-[17rem]">
      <div className="flex flex-col gap-6">
        <h3 className="text-base font-medium leading-[1.3] text-[#000d12]">{title}</h3>
        <p className="text-base leading-[1.3] text-[#000d12]/70">{description}</p>
      </div>
      <FeatureChecklist items={items} />
    </div>
  );

  return (
    <article
      className={cn(
        "flex flex-col items-center justify-center gap-10 lg:gap-20",
        phonePosition === "right"
          ? "md:flex-row-reverse lg:justify-end"
          : "md:flex-row lg:justify-start",
      )}
    >
      <PhoneMockup screenSrc={screenSrc} alt={screenAlt} />
      {content}
    </article>
  );
}

export default function DigitalBankingSection() {
  return (
    <section
      aria-labelledby="digital-banking-heading"
      className="digital-banking-section relative overflow-hidden"
    >
      <SectionBackground />
      <div>
        <div className="relative z-10 px-5 py-16 sm:px-8 sm:py-20 md:px-12 md:py-24 lg:px-16 lg:py-[6.25rem] xl:px-20 max-w-[1440px] mx-auto">
          <div className="grid gap-16 lg:grid-cols-[minmax(0,27.437rem)_1fr] lg:gap-x-12 xl:gap-x-20">
            <header className="flex flex-col items-center text-center gap-9  lg:sticky lg:top-0 lg:self-start lg:items-start lg:text-left">
              <div className="flex flex-col gap-4">
                <h2
                  id="digital-banking-heading"
                  className="max-w-[27.5rem] text-[clamp(2rem,4vw,3.3125rem)] font-normal leading-[1.2] tracking-[-0.033125rem] text-[#000d12]/95"
                >
                  Digital banking out-of-the-box
                </h2>
                <p className="max-w-[23.75rem] text-base leading-[1.3] text-[#000d12]/70">
                  N7 helps your financial institution improve the client experience,
                  automate and optimize procedures
                </p>
              </div>

              <div className="flex flex-col items-start gap-4">
                <Button
                  variant="contained"
                  className="digital-banking-btn-primary font-heading !min-h-[3rem] !w-fit !rounded-[0.625rem] !px-[3.1875rem] !py-[0.9375rem] !text-[0.9375rem] !font-normal !tracking-normal"
                  data-transition="all"
                >
                  Request Demo
                </Button>
                <LearnMoreLink />
              </div>
            </header>

            <div className="flex flex-col gap-[6.875rem]">
              {featureRows.map((row) => (
                <FeatureRow key={row.id} {...row} />
              ))}
            </div>
          </div>

          <div className="digital-banking-cta-stack relative mt-16 sm:mt-20 lg:mt-[6.875rem]">
            <div className="relative h-0 w-full" aria-hidden="true">
              <Image
                src="/images/home-page/digital-banking/bg-7.png"
                alt=""
                width={491}
                height={1048}
                className="digital-banking-bg digital-banking-bg-7 pointer-events-none"
              />
            </div>

            <div className="digital-banking-cta-card relative z-10 overflow-hidden rounded-[1.6875rem] px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-[112px]">
              <CtaCardBackground />

              <div className="relative z-10 flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex max-w-[38rem] flex-col gap-8">
                  <h3 className="text-[clamp(1.75rem,3.5vw,3.313rem)] font-normal leading-[1.2] tracking-[-0.033125rem] text-[#e9f4f9]">
                    Take the full advantage of going paper-less now.
                  </h3>
                  <p className="max-w-[28.9375rem] text-base leading-[1.3] text-[#e9f4f9]/70">
                    N7 helps your financial institution improve the client experience,
                    automate and optimize procedures, simplify banking operations
                  </p>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:gap-10">
                  <Button
                    variant="outlined"
                    className="digital-banking-btn-outline font-heading !min-h-[3rem] !rounded-[0.625rem] !px-[3.6875rem] !py-[0.9375rem] !text-[0.9375rem] !font-normal !tracking-normal !uppercase"
                    data-transition="all"
                  >
                    Contact Us
                  </Button>
                  <Button
                    variant="contained"
                    className="digital-banking-btn-primary font-heading !min-h-[3rem] !rounded-[0.625rem] !px-[3.1875rem] !py-[0.9375rem] !text-[0.9375rem] !font-normal !tracking-normal !uppercase"
                    data-transition="all"
                  >
                    Request Demo
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
