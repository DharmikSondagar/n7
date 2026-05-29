import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Link from "next/link";

import { FONT_CHIVO_MONO } from "@/lib/fonts";

export function InsightsReadAllLink() {
  return (
    <div className="mt-6 flex justify-end sm:mt-7">
      <Link
        href="#"
        className="group inline-flex items-center gap-1.5 text-[13px] font-normal uppercase tracking-[0.04em] text-[#00B4FD] transition-opacity hover:opacity-85"
        style={{ fontFamily: FONT_CHIVO_MONO }}
      >
        <span className="underline decoration-1 underline-offset-[5px]">READ ALL</span>
        <span>INSIGHTS</span>
        <ArrowForwardIcon sx={{ fontSize: 16 }} aria-hidden />
      </Link>
    </div>
  );
}
