import Image from "next/image";
import Link from "next/link";

export type CaseStudyCardData = {
  id: string;
  category: string;
  title: string;
  brandName: string;
  href: string;
};

type CaseStudyCardProps = {
  study: CaseStudyCardData;
};

export function CaseStudyCard({ study }: CaseStudyCardProps) {
  return (
    <article className="case-study-card box-border flex h-full w-[90%] min-w-0 max-w-full flex-col overflow-hidden rounded-[1.6875rem] bg-[#01141B] p-4 gap-4 sm:p-6 sm:gap-6 sm:flex-row lg:w-[70.486vw] lg:max-w-[1015px] lg:gap-[78px]">
      <div className="case-study-card-visual flex min-w-0 bg-[#07193C] px-4 py-8 sm:w-[35%] sm:px-8 sm:py-12 lg:px-12 rounded-md">
        <div className="grid h-full w-full grid-cols-2 content-between gap-x-3 gap-y-3 md:gap-x-6 md:gap-y-6 xl:gap-x-[90px] xl:gap-y-6">
          {Array.from({ length: 4 }).map((_, index) => (
            <Image
              key={index}
              src="/images/home-page/case-studies/x-icon.svg"
              alt=""
              width={139}
              height={139}
              className="w-full"
            />
          ))}
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-6 py-4 sm:gap-8 sm:py-[30px] lg:mr-[48px]">
        <div className="flex flex-col gap-6 text-left">
          <p className="font-heading text-xs uppercase tracking-normal text-[#2490BB]">
            {study.category}
          </p>
          <h3 className="max-w-[423px] text-[clamp(1.5rem,3vw,2.7rem)] font-normal leading-[1.2] tracking-[-0.02em] text-[#e9f4f9]">
            {study.title}
          </h3>
          <div className="flex items-center gap-2.5">
            <span
              className="flex size-8 shrink-0 items-center justify-center rounded-full text-[#e9f4f9]"
              aria-hidden="true"
            >
              <Image
                src="/icons/lightning-icon.svg"
                alt="lightning icon"
                width={30}
                height={30}
              />
            </span>
            <span className="text-base lg:text-[23px] text-[#586E84] font-bold">
              {study.brandName}
            </span>
          </div>
        </div>

        <Link
          href={study.href}
          className="font-heading flex items-center justify-center rounded-[10px] border border-custom-white px-6 py-3.5 text-xs uppercase tracking-normal text-custom-white transition-colors hover:bg-custom-white/10 opacity-50"
          data-transition="all"
        >
          Read More
        </Link>
      </div>
    </article>
  );
}
