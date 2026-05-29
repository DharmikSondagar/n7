import { HeroCtaButtons } from "./hero-cta-buttons";

export function HeroContent() {
  return (
    <div className="flex flex-col justify-center">
      <h1
        id="hero-heading"
        className="text-[2rem] font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-[2.5rem] md:text-[2.75rem] lg:text-[3.25rem] xl:text-[67px] xl:leading-[120%]"
      >
        The new foundation of modern banking
      </h1>

      <p className="mt-5 max-w-[520px] text-base leading-[1.65] text-[#8b9da8] sm:mt-4 sm:text-lg md:mt-4 md:leading-[120%]">
        We drive innovation and growth, provide seamless customer experience and
        operational excellence
      </p>

      <HeroCtaButtons className="mt-8 sm:mt-10 md:mt-13" />
    </div>
  );
}
