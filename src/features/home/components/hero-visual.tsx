import Image from "next/image";

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[626px] lg:mx-0 lg:max-w-none">
      <div aria-hidden="true" className="hero-image-glow" />

      <div className="relative z-10 overflow-visible rounded-[1.75rem] sm:rounded-[2rem] lg:rounded-[2.25rem]">
        <Image
          src="/images/home-page/hero-section-right-image.png"
          alt="Customer using mobile banking on a laptop and smartphone"
          width={626}
          height={315}
          priority
          className="relative z-10 h-auto w-full rounded-[1.75rem] object-cover sm:rounded-[2rem] lg:rounded-[2.25rem]"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 80vw, 626px"
        />
      </div>
    </div>
  );
}
