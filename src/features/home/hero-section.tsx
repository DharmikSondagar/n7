import { HeroContent } from "./components/hero-content";
import { HeroTrustedBy } from "./components/hero-trusted-by";
import { HeroVisual } from "./components/hero-visual";

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="hero-section relative overflow-x-clip"
    >
      <div className="hero-section-inner px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 md:px-12 md:pb-24 lg:px-16 lg:pb-28 lg:pt-36 xl:ps-20 xl:pe-15">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-8 lg:gap-10 xl:gap-16">
          <div className="order-2 md:order-1 lg:order-none">
            <HeroContent />
            <HeroTrustedBy className="hidden md:block" />
          </div>

          <div className="order-1 md:order-2 lg:order-none">
            <HeroVisual />
          </div>
        </div>

        <HeroTrustedBy className="mt-10 md:hidden" />
      </div>
    </section>
  );
}
