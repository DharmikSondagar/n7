"use client";

import Button from "@mui/material/Button";

import { FONT_CHIVO_MONO } from "@/lib/fonts";
import { cn } from "@/utils";

type HeroCtaButtonsProps = {
  className?: string;
};

export function HeroCtaButtons({ className }: HeroCtaButtonsProps) {
  return (
    <div className={cn("flex w-full flex-col gap-3 sm:flex-row sm:gap-4", className)}>
      <Button
        variant="contained"
        color="primary"
        className="hero-btn-primary"
        disableElevation
        data-transition="all"
        sx={{
          fontFamily: FONT_CHIVO_MONO,
          width: { xs: "100%", sm: 210 },
          height: { xs: 38, sm: 48 },
          fontSize: 15,
          fontWeight: 400,
          borderRadius: "10px",
        }}
      >
        REQUEST DEMO
      </Button>
      <Button
        variant="outlined"
        className="hero-btn-secondary"
        data-transition="all"
        sx={{
          fontFamily: FONT_CHIVO_MONO,
          width: { xs: "100%", sm: 210 },
          height: { xs: 38, sm: 48 },
          fontSize: 15,
          fontWeight: 400,
          borderRadius: "10px",
          border: "1px solid #E9F4F9",
          color: "#E9F4F9",
        }}
      >
        CONTACT US
      </Button>
    </div>
  );
}
