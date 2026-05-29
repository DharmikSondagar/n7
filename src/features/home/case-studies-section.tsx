import { CaseStudiesSwiper } from "./components/case-studies-section/case-studies-swiper";

export default function CaseStudiesSection() {
  return (
    <section
      aria-labelledby="case-studies-heading"
      className="case-studies-section overflow-hidden bg-[#000d12] py-16 sm:py-20 md:py-24 lg:py-28 "
    >
      <div className="bg-[#000d12] max-w-[1440px] mx-auto w-full overflow-hidden   px-5 sm:px-8 md:px-12 lg:px-16 xl:px-[123px]">
        <h2
          id="case-studies-heading"
          className="mb-12 text-center text-[clamp(1.75rem,4vw,3.3125rem)] font-normal leading-[1.2] tracking-[-0.033125rem] text-[#e9f4f9] sm:mb-14 lg:mb-16"
        >
          Our Case Studies
        </h2>

        <CaseStudiesSwiper />
      </div>
    </section>
  );
}
