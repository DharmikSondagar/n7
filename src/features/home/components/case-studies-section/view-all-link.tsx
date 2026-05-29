import Image from "next/image";
import Link from "next/link";

export function ViewAllLink() {
  return (
    <Link
      href="#"
      className="group inline-flex w-fit flex-col gap-0.5"
      data-transition="all"
    >
      <span className="font-heading flex items-center gap-1.5 text-sm uppercase tracking-normal text-blue">
        View All
        <Image
          src="/icons/arrow-right-blue.svg"
          alt=""
          width={14}
          height={15}
          className="size-3.5 transition-transform group-hover:translate-x-0.5"
        />
      </span>
      <div className="h-px w-[33px] bg-blue transition-[width] duration-300 ease-out group-hover:w-full" />
    </Link>
  );
}
