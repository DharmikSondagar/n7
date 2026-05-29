import Image from "next/image";

import type { InsightArticle } from "@/features/home/data/insights";
import { FONT_CHIVO_MONO } from "@/lib/fonts";
import { cn } from "@/utils";

import { InsightsOutlinedButton } from "./insights-outlined-button";

type InsightCardProps = {
  article: InsightArticle;
  featured?: boolean;
  imageSrc?: string;
  className?: string;
};

export function InsightCard({
  article,
  featured = false,
  imageSrc,
  className,
}: InsightCardProps) {
  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-[18px] bg-[#01141B] p-6 md:py-[25.5px] md:px-[30px]",
        featured && "sm:flex-row sm:items-stretch sm:gap-8 !md:px-6 ",
        className,
      )}
    >
      {featured && imageSrc ? (
        <div className="relative mb-6 aspect-[295/267] w-full shrink-0 overflow-hidden rounded-xl sm:mb-0 sm:w-[200px] md:w-[220px] xl:w-[295px]">
          <Image
            src={imageSrc}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, 220px"
            className="object-cover"
          />
        </div>
      ) : null}

      <div className="flex min-h-0 flex-1 flex-col">
        <p
          className="text-[11px] font-normal uppercase leading-none tracking-[0.06em] text-[#2490BB]"
          style={{ fontFamily: FONT_CHIVO_MONO }}
        >
          {article.category}
        </p>

        <h3 className="mt-3 text-lg font-normal leading-[1.35] tracking-[-0.02em] text-white sm:text-[27px]">
          {article.title}
        </h3>

        <p className="mt-3 text-sm leading-none text-[#64A8C4]">
          {article.author} {article.date}
        </p>

        <div className="mt-auto pt-15">
          <InsightsOutlinedButton fullWidth>READ MORE</InsightsOutlinedButton>
        </div>
      </div>
    </article>
  );
}
