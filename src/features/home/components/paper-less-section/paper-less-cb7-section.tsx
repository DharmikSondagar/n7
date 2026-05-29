"use client";

import Button from "@mui/material/Button";
import Image from "next/image";

import cb7Image from "../../../../../public/icons/CB7.svg";

export default function PaperlessCB7Section() {
  return (
    <section
      aria-labelledby="paperless-cta-heading"
      className="bg-[linear-gradient(99.21deg,#031E2A_-12.22%,#000D12_59.26%)] my-[60px] sm:my-[100px] md:my-[110px] lg:my-[121px] mx-5 sm:mx-8 md:mx-12 lg:mx-[80px] rounded-[27px] relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[27px]"
      >
        <Image
          src={cb7Image}
          alt="CB7"
          fill
          priority={false}
          className="object-contain object-right opacity-90"
        />
      </div>

      <div className="mx-auto w-full max-w-360 px-5 py-16 sm:px-8 sm:py-20 md:px-12 lg:px-16 lg:py-24 xl:px-20">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="mx-auto flex w-fit max-w-full flex-col gap-8 text-left lg:mx-0">
            <h2
              id="paperless-cta-heading"
              className="max-w-[37.99rem] text-[clamp(1.75rem,4vw,3.3125rem)] font-normal leading-[1.2] tracking-[-0.033125rem] text-[#e9f4f9]"
            >
              Take the full advantage of going paper-less now.
            </h2>
            <p className="max-w-[28.9325rem] text-base leading-[1.3] text-[#e9f4f9]/70">
              CB7 helps your financial institution improve the client experience,
              automate and optimize procedures, simplify banking operations
            </p>
          </div>

          <div className="mx-auto flex w-fit flex-col gap-4 sm:flex-row sm:items-center sm:gap-10 lg:mx-0 lg:shrink-0">
            <Button
              variant="outlined"
              className="digital-banking-btn-outline font-heading min-h-12! rounded-[0.625rem]! px-14.75! py-3.75! text-[0.9375rem]! font-normal! tracking-normal! uppercase!"
              data-transition="all"
            >
              Contact Us
            </Button>
            <Button
              variant="contained"
              className="digital-banking-btn-primary font-heading min-h-12! rounded-[0.625rem]! px-12.75! py-3.75! text-[0.9375rem]! font-normal! tracking-normal! uppercase!"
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
