import Image from "next/image";

import {
  footerBankingLinks,
  footerCopyright,
  footerLocations,
  footerSocialLinks,
  footerSolutionsLinks,
} from "./footer-data";
import { FooterLink } from "./footer-link";

function FooterAddressBlock({
  title,
  lines,
  widthClass,
}: {
  title: string;
  lines: readonly string[];
  widthClass: string;
}) {
  return (
    <div className={`flex flex-col gap-4 text-base text-[#e9f4f9] ${widthClass}`}>
      <p className="font-medium leading-[1.3]">{title}</p>
      <div className="font-normal leading-[1.3] text-[#e9f4f9]/70">
        {lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  );
}

function FooterNavBlock({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string; alignTop?: boolean }[];
}) {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-base font-medium leading-[1.3] text-[#e9f4f9]">{title}</p>
      <nav aria-label={title} className="flex flex-col gap-2.5">
        {links.map((link) => (
          <FooterLink key={link.label} href={link.href} alignTop={link.alignTop}>
            {link.label}
          </FooterLink>
        ))}
      </nav>
    </div>
  );
}

export default function SiteFooter() {
  return (
    <footer className="site-footer relative overflow-hidden bg-[#000d12]">
      <div aria-hidden="true" className="site-footer-glow pointer-events-none" />

      <div className="relative z-10  px-5 pb-10 pt-16 sm:px-8 sm:pb-12 sm:pt-20 md:pl-12 md:pr-16 lg:pb-14 lg:pt-32.5 xl:px-20 lg:pl-[53px]! lg:pr-[53px]">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-10 xl:gap-16">
          <div className="shrink-0 lg:w-[clamp(17.5rem,30.556vw,27.5rem)]">
            <Image
              src="/images/footer/n7-footer.svg"
              alt="N7"
              width={440}
              height={233}
              className="h-auto w-full max-w-110 lg:max-w-[clamp(17.5rem,30.556vw,27.5rem)]"
              priority={false}
            />
          </div>

          <div className="flex flex-1 flex-col gap-[6.6875rem] lg:gap-32">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[2.125rem] lg:items-start">
              {footerLocations.map((location) => (
                <FooterAddressBlock key={location.id} {...location} />
              ))}
            </div>

            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[2.125rem] lg:items-start">
              <FooterNavBlock title="Solutions" links={footerSolutionsLinks} />
              <FooterNavBlock title="N7 Banking" links={footerBankingLinks} />
              <FooterNavBlock title="Our Socials" links={footerSocialLinks} />
            </div>
          </div>
        </div>

        <p className="mt-12 max-w-[48.75rem] text-sm leading-[1.3] text-[#e9f4f9]/30 lg:mt-16 lg:ml-[calc(27.5rem+2.5rem)] xl:ml-[calc(27.5rem+4rem)]">
          {footerCopyright}
        </p>
      </div>
    </footer>
  );
}
