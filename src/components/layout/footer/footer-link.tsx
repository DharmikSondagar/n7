import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type FooterLinkProps = {
  href: string;
  children: ReactNode;
  alignTop?: boolean;
};

export function FooterLink({ href, children, alignTop }: FooterLinkProps) {
  return (
    <Link
      href={href}
      className={`group flex gap-3.5 text-base leading-[1.3] text-[#e9f4f9]/70 transition-colors hover:text-[#e9f4f9] ${
        alignTop ? "items-start" : "items-center"
      }`}
      data-transition="all"
    >
      <span className="w-34 max-w-34">{children}</span>
      <Image
        src="/icons/arrow-right-blue.svg"
        alt=""
        width={14}
        height={15}
        className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
      />
    </Link>
  );
}
