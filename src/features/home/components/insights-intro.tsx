import { InsightsOutlinedButton } from "./insights-outlined-button";

export function InsightsIntro() {
  return (
    <div className="flex flex-col lg:max-w-[463px] lg:pt-1">
      <h2
        id="insights-heading"
        className="text-[2rem] font-normal leading-[1.15] tracking-[-0.03em] text-white sm:text-[2.25rem] md:text-[2.5rem] lg:text-[2.75rem] xl:text-[37px] xl:leading-[1.2]"
      >
        Get yourself up-to-speed on all the things happening in fintech
      </h2>

      <div className="mt-10 sm:mt-12 md:mt-14">
        <InsightsOutlinedButton variant="accent">INSIGHTS</InsightsOutlinedButton>
      </div>
    </div>
  );
}
