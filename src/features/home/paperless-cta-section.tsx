"use client";

import Button from "@mui/material/Button";

export default function PaperlessCtaSection() {
  return (
    <section aria-labelledby="paperless-cta-heading" className="bg-[#000d12]">
      <div className="mx-auto w-full max-w-[90rem] px-5 py-16 sm:px-8 sm:py-20 md:px-12 lg:px-16 lg:py-24 xl:px-20">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="mx-auto flex w-fit max-w-full flex-col gap-8 text-left lg:mx-0">
            <h2
              id="paperless-cta-heading"
              className="max-w-[37.99rem] text-[clamp(1.75rem,4vw,3.3125rem)] font-normal leading-[1.2] tracking-[-0.033125rem] text-[#e9f4f9]"
            >
              Take the full advantage of going paper-less now.
            </h2>
            <p className="max-w-[28.9325rem] text-base leading-[1.3] text-[#e9f4f9]/70">
              N7 helps your financial institution improve the client experience,
              automate and optimize procedures, simplify banking operations
            </p>
          </div>

          <div className="mx-auto flex w-fit flex-col gap-4 sm:flex-row sm:items-center sm:gap-10 lg:mx-0 lg:shrink-0">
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
    </section>
  );
}
