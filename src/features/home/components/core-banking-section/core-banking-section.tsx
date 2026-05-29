"use client";

import Button from "@mui/material/Button";
import Image from "next/image";

import { FONT_CHIVO_MONO } from "@/lib/fonts";

import cb7Image from "../../../../../public/icons/CB7.svg";
import Laptop from "../../../../../public/icons/core-banking-section/mac-book.svg";
import arrowIcon from "../../../../../public/icons/solution-section/arrow-icon.svg";

export default function CoreBankingSection() {
  return (
    <section className="relative w-full bg-[#040C14] overflow-hidden mx-auto max-w-[1440px]">
      <div className="absolute bottom-[-50px] md:bottom-[131px] right-[-19px] md:right-[-112px] w-[120px] sm:w-[220px] md:w-[556px] h-[120px] sm:h-[220px] md:h-[556px] rounded-full opacity-10 bg-[linear-gradient(103.43deg,#00B4FD_-1.02%,#003ACE_83.53%)] blur-[100px]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[27px]"
      >
        <Image
          src={cb7Image}
          alt="CB7"
          fill
          priority={false}
          className="object-contain object-left opacity-120 scale-[0.7] origin-left"
        />
      </div>

      <div className="relative w-full pl-5 sm:pl-8 md:pl-12 py-10 lg:py-[80px]">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 lg:gap-20">
          <div className="pr-6 order-2 md:order-1 md:pr-10">
            <h1 className="text-white text-3xl md:text-3xl lg:text-4xl xl:text-[53px] font-medium leading-tight">
              A complete cloud-based core banking.
            </h1>

            <p className="mt-4 text-[#E9F4F9] text-sm sm:text-[14px] lg:text-[16px] sm:max-w-[327px] fonnt-normal opacity-80">
              Faster time to market with our cloud-based core banking services
            </p>

            <div className="mt-9 mb-4 flex flex-col sm:flex-row gap-5">
              <Button
                variant="contained"
                color="primary"
                className="hero-btn-primary"
                disableElevation
                data-transition="all"
                sx={{
                  fontFamily: FONT_CHIVO_MONO,
                  width: 210,
                  height: 48,
                  fontSize: 15,
                  fontWeight: 400,
                  borderRadius: "10px",
                }}
              >
                REQUEST DEMO
              </Button>
            </div>
            <button
              type="button"
              className="group inline-flex w-fit flex-col gap-0.5"
              data-transition="all"
            >
              <span className="font-heading flex items-center gap-1.5 text-sm uppercase tracking-normal text-blue">
                LEARN MORE
                <Image
                  src={arrowIcon}
                  alt=""
                  width={14}
                  height={15}
                  className="size-3.5 transition-transform group-hover:translate-x-0.5"
                />
              </span>
              <div className="h-px w-[33px] bg-blue transition-[width] duration-300 ease-out group-hover:w-full" />
            </button>
          </div>

          <div className="relative w-full order-1 md:order-2 justify-end items-center select-none hidden md:block">
            <div className="relative w-full max-w-[651px] lg:left-10 xl:left-20">
              <div className="relative overflow-hidden bg-linear-to-b">
                <div className="w-full h-auto flex items-center justify-end">
                  <Image
                    src={Laptop}
                    alt="Core Banking Dashboard Platform"
                    width={651}
                    height={461}
                    priority
                    className="w-full h-auto object-contain object-right max-h-[461px]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
