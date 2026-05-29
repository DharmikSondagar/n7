"use client";

import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import type { NavMenuItem } from "@/components/layout/navbar/navbar-data";
import { cn } from "@/utils";

type NavbarDropdownProps = {
  label: string;
  items: NavMenuItem[];
  align?: "left" | "right";
};

export function NavbarDropdown({ label, items, align = "left" }: NavbarDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const buttonId = useId();

  useEffect(() => {
    if (!open) {
      return;
    }

    function handlePointerDown(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        id={buttonId}
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={menuId}
        onClick={() => setOpen((current) => !current)}
        className="font-heading flex items-center gap-0.5 text-xs uppercase text-custom-white transition-opacity hover:opacity-80 cursor-pointer"
      >
        {label}
        <KeyboardArrowDownIcon
          sx={{ fontSize: 16 }}
          className={cn("transition-transform duration-200", open && "rotate-180")}
          aria-hidden
        />
      </button>

      {open ? (
        <div
          id={menuId}
          role="menu"
          aria-labelledby={buttonId}
          className={cn(
            "absolute top-[calc(100%+10px)] z-[1001] min-w-[15.5rem] rounded-xl border border-white/10 bg-[#1f1f1f]/95 py-2 shadow-[0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-md",
            align === "right" ? "right-0" : "left-0",
          )}
        >
          <ul className="flex flex-col">
            {items.map((item) => (
              <li key={item.label} role="none">
                <Link
                  href={item.href}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2.5 text-xs font-normal normal-case leading-snug text-[#e9f4f9]/90 transition-colors hover:bg-white/6 hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
