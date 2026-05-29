"use client";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

import Image from "next/image";
import { useRef } from "react";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay, EffectCoverflow, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { CaseStudyCard, type CaseStudyCardData } from "./case-study-card";
import { ViewAllLink } from "./view-all-link";

const caseStudySlides: CaseStudyCardData[] = Array.from({ length: 4 }, (_, index) => ({
  id: `case-study-${index + 1}`,
  category: "Getting Started",
  title: "How we help brand reach out to more people",
  brandName: "Zoomerr",
  href: "#",
}));

export function CaseStudiesSwiper() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <div className="case-studies-swiper min-w-0 max-w-full overflow-hidden">
      <Swiper
        className="case-studies-swiper__carousel max-w-full overflow-hidden! lg:overflow-visible!"
        modules={[EffectCoverflow, Pagination, Autoplay]}
        effect="coverflow"
        centeredSlides
        loop={true}
        slidesPerView={1}
        spaceBetween={0}
        speed={500}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 0,
          modifier: 1,
          slideShadows: false,
        }}
        breakpoints={{
          1024: {
            loop: true,
            slidesPerView: "auto",
            spaceBetween: 24,
            coverflowEffect: {
              rotate: 0,
              stretch: 0,
              depth: 120,
              modifier: 2.2,
              slideShadows: true,
            },
          },
        }}
        pagination={{
          el: ".case-studies-swiper__pagination",
          clickable: true,
          bulletClass: "case-studies-swiper__bullet",
          bulletActiveClass: "case-studies-swiper__bullet--active",
        }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
      >
        {caseStudySlides.map((study) => (
          <SwiperSlide
            key={study.id}
            className="case-studies-swiper__slide box-border max-w-full min-w-0 lg:w-[70.486vw]! lg:max-w-[1015px]! flex! justify-center!"
          >
            <CaseStudyCard study={study} />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="relative mt-10 flex flex-col items-center gap-6 sm:mt-12 lg:mt-14">
        <div className="flex items-center gap-4 sm:gap-5">
          <button
            type="button"
            className="case-studies-swiper__nav-btn"
            aria-label="Previous case study"
            onClick={() => swiperRef.current?.slidePrev()}
          >
            <Image
              src="/icons/swiper-arrow-right.svg"
              alt="chevron left"
              className="rotate-180"
              width={22}
              height={22}
            />
          </button>

          <div className="case-studies-swiper__pagination" />

          <button
            type="button"
            className="case-studies-swiper__nav-btn"
            aria-label="Next case study"
            onClick={() => swiperRef.current?.slideNext()}
          >
            <Image
              src="/icons/swiper-arrow-right.svg"
              alt="chevron right"
              width={22}
              height={22}
            />
          </button>
        </div>

        <div className="lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2">
          <ViewAllLink />
        </div>
      </div>
    </div>
  );
}
