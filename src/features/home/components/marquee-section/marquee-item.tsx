import Image from "next/image";

const marqueeTextClass =
  "font-heading text-[1.75rem] font-semibold tracking-normal text-[#000d12] sm:text-[2rem] md:text-[2.5rem] lg:text-[2.9375rem]";

const marqueeBrandTextClass =
  "marquee-brand-text font-heading text-[1.75rem] font-semibold tracking-normal sm:text-[2rem] md:text-[2.5rem] lg:text-[2.9375rem]";

const marqueeIconClass = "h-[66px] w-auto";
const marqueeSeparatorClass =
  "size-[1.75rem] shrink-0 sm:size-[2rem] md:size-[2.5rem] lg:size-[3.625rem]";

type MarqueeItemProps = {
  brand: "CB7" | "N7";
};

export default function MarqueeItem({ brand }: MarqueeItemProps) {
  return (
    <span className="flex shrink-0 items-center gap-4 px-4 sm:gap-6 sm:px-6">
      <span className={marqueeTextClass}>Say</span>

      <Image
        src="/images/home-page/marquee/waving-hello.gif"
        alt=""
        width={47}
        height={47}
        unoptimized
        className={marqueeIconClass}
      />

      <span className={marqueeTextClass}>to the new way of banking</span>

      <Image
        src="/images/home-page/marquee/marque-seperator.svg"
        alt=""
        width={58}
        height={58}
        className={marqueeSeparatorClass}
      />

      <span className={marqueeBrandTextClass}>{brand}</span>

      <Image
        src="/images/home-page/marquee/marque-seperator.svg"
        alt=""
        width={58}
        height={58}
        className={marqueeSeparatorClass}
      />
    </span>
  );
}
