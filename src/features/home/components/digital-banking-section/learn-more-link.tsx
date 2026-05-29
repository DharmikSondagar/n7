import Image from "next/image";
import Link from "next/link";

export function LearnMoreLink() {
  return (
    <Link
      href="#"
      className="group inline-flex w-fit flex-col gap-0.5"
      data-transition="all"
    >
      <span className="digital-banking-learn-more font-heading flex items-center gap-1.5 text-sm uppercase">
        learn more
        <Image
          src="/icons/arrow-right-gradient.svg"
          alt=""
          width={14}
          height={15}
          className="size-3.5 transition-transform group-hover:translate-x-0.5"
        />
      </span>
      <div className="h-px w-[33px] bg-linear-to-r from-[#00b4fd] to-[#003ace] transition-[width] duration-300 ease-out group-hover:w-full" />
    </Link>
  );
}
