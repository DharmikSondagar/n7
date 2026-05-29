"use client";

import Image from "next/image";

import Laptop from "../../../../../public/icons/what-you-will-get-section/mac.svg";
import { features } from "./constant/features";

export default function WhatYouWillGetSection() {
  const firstGroup = features.slice(0, 5);
  const secondGroup = features.slice(5, 9);
  return (
    <section className="relative overflow-hidden bg-[#020B14] mx-auto max-w-[1440px]">
      <div className="absolute right-[-180px] top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-[#003ACE]/30 blur-[140px]" />

      <div className="relative mx-auto max-w-[1440px] md:pr-10 xl:pr-20 pb-6 sm:py-14 lg:py-20">
        <div className="flex flex-col md:grid md:grid-cols-2 items-center gap-10 md:gap-10 lg:gap-20">
          <div className="relative w-full justify-start items-center select-none hidden md:block">
            <div className="relative w-full max-w-[651px] right-0 sm:right-25 md:right-10 lg:right-15 xl:right-25">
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

          <div className="max-w-[590px] mr-auto px-5 sm:px-8 md:mr-0 md:px-0 lg:px-0">
            <h1 className="text-[20px] leading-tight font-medium text-white sm:text-[24px] md:text-[22px] lg:text-[27px]">
              Run a more efficient, flexible, and digitally connected core banking
              system
            </h1>

            <p className="mt-6 md:mt-[34px] text-[16px] font-semibold text-[#E9F4F9]">
              What you will get:
            </p>

            <div className="mt-[14px] grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-4 lg:gap-x-[29px]">
              <div className="flex flex-col gap-[10px]">
                {firstGroup.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-2 sm:gap-[10px] text-[#D9E7F1]  lg:max-w-[296px]"
                  >
                    <div className="mt-[3px] flex h-5 w-5 min-w-5 items-center justify-center rounded-full bg-[#0066FF]">
                      <span className="text-[11px] text-white">✓</span>
                    </div>
                    <p className="text-[16px] leading-normal opacity-80">{item}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-[10px]">
                {secondGroup.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-[10px] text-[#D9E7F1] max-w-[296px]"
                  >
                    <div className="mt-[3px] flex h-5 w-5 min-w-5 items-center justify-center rounded-full bg-[#0066FF]">
                      <span className="text-[11px] text-white">✓</span>
                    </div>
                    <p className="text-[16px] leading-normal opacity-80">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
