"use client";

import type { ButtonProps } from "@mui/material/Button";
import Button from "@mui/material/Button";
import type { ReactNode } from "react";

import { FONT_CHIVO_MONO } from "@/lib/fonts";
import { cn } from "@/utils";

type InsightsOutlinedButtonProps = {
  children: ReactNode;
  className?: string;
  variant?: "accent" | "light";
} & Pick<ButtonProps, "fullWidth" | "href" | "component">;

export function InsightsOutlinedButton({
  children,
  className,
  variant = "light",
  fullWidth,
  ...props
}: InsightsOutlinedButtonProps) {
  const isAccent = variant === "accent";

  return (
    <Button
      variant="outlined"
      fullWidth={fullWidth}
      disableElevation
      className={cn("insights-outlined-btn", className)}
      data-transition="all"
      sx={{
        fontFamily: FONT_CHIVO_MONO,
        fontSize: isAccent ? 12 : 13,
        fontWeight: 400,
        lineHeight: 1,
        letterSpacing: "0.02em",
        textTransform: "uppercase",
        borderRadius: "10px",
        minHeight: isAccent ? 40 : 44,
        px: isAccent ? 7.5 : 2.5,
        py: isAccent ? 1 : 1.25,
        border: isAccent ? "1px solid #E9F4F9" : "1px solid #E9F4F9",
        color: isAccent ? "#E9F4F9" : "#E9F4F9",
        "&:hover": {
          border: isAccent ? "1px solid #fff" : "1px solid #E9F4F9",
          backgroundColor: "rgba(233, 244, 249, 0.06)",
        },
      }}
      {...props}
    >
      {children}
    </Button>
  );
}
