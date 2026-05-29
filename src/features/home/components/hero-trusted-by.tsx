import Image from "next/image";

import { cn } from "@/utils";

type TrustedLogoProps = {
  children: React.ReactNode;
  className?: string;
};

function TrustedLogo({ children, className }: TrustedLogoProps) {
  return (
    <li
      className={cn(
        "flex shrink-0 items-center text-white/35 transition-opacity duration-300 hover:text-white/55",
        className,
      )}
    >
      {children}
    </li>
  );
}

type HeroTrustedByProps = {
  className?: string;
};

const Brands = [
  {
    name: "SHELLS",
    logo: "/images/home-page/shells-logo.svg",
  },
  {
    name: "SmartFinder",
    logo: "/images/home-page/smart-finder-logo.svg",
  },
  {
    name: "Zoomerr",
    logo: "/images/home-page/zoomerr-logo.svg",
  },
  {
    name: "ArtVenue",
    logo: "/images/home-page/art-vanue-logo.svg",
  },
  {
    name: "kontrastr",
    logo: "/images/home-page/kontraster-logo.svg",
  },
  {
    name: "WAVESMARATHON",
    logo: "/images/home-page/waves-smarthons-logo.svg",
  },
];

export function HeroTrustedBy({ className }: HeroTrustedByProps) {
  return (
    <section
      aria-label="Trusted by leading companies"
      className={cn("mt-12 md:mt-16 lg:mt-20", className)}
    >
      <p className="font-heading text-[0.65rem] font-medium uppercase tracking-[0.12em] text-white/45 sm:text-xs">
        Trusted By:
      </p>

      <ul className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-4 sm:gap-x-8 md:gap-x-4.5 lg:gap-x-4.5">
        {Brands.map((brand) => (
          <TrustedLogo key={brand.name}>
            <img src={brand.logo} alt={brand.name} className="" />
          </TrustedLogo>
        ))}
      </ul>
    </section>
  );
}
