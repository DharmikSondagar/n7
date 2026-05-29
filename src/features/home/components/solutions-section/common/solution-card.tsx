import Image from "next/image";

import arrowIcon from "../../../../../../public/icons/solution-section/arrow-icon.svg";

interface SolutionCardProps {
  title: string;
  description: string;
  icon: string;
  buttonText: string;
}

export default function SolutionCard({
  title,
  description,
  icon,
  buttonText,
}: SolutionCardProps) {
  return (
    <article className="group relative transition-all duration-500 hover:-translate-y-1">
      {/* Icon */}
      <div className="mb-[26px]">
        <div className="flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300">
          <Image
            src={icon}
            alt={title}
            width={49}
            height={49}
            className="object-contain"
          />
        </div>
      </div>

      {/* Title */}
      <h3 className="text-[22px] leading-tight text-[#E9F4F9] transition-colors duration-300 group-hover:text-cyan-300">
        {title}
      </h3>

      {/* Description */}
      <p className="mt-8 max-w-[320px] text-[16px] leading-[1.4] text-[#E9F4F9] opacity-70">
        {description}
      </p>

      {/* Button */}
      <button
        type="button"
        className="group mt-[26px] inline-flex w-fit flex-col gap-0.5"
        data-transition="all"
      >
        <span className="font-heading flex items-center gap-1.5 text-sm uppercase tracking-normal text-blue">
          {buttonText}
          <Image
            src={arrowIcon}
            alt=""
            width={14}
            height={15}
            className="size-3.5 transition-transform group-hover:translate-x-0.5"
          />
        </span>
        <div className="h-px w-[33px] bg-blue transition-[width] duration-300 ease-out group-hover:w-full" />
      </button>
    </article>
  );
}
