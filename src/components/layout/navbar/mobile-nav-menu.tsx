"use client";

import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import Link from "next/link";
import { useState } from "react";

import type { NavMenuItem } from "@/components/layout/navbar/navbar-data";
import { cn } from "@/utils";

type MobileNavAccordionProps = {
  label: string;
  items: NavMenuItem[];
};

function MobileNavAccordion({ label, items }: MobileNavAccordionProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/10">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="font-heading flex w-full items-center justify-between py-3.5 text-xs uppercase text-custom-white"
      >
        {label}
        <KeyboardArrowDownIcon
          sx={{ fontSize: 18 }}
          className={cn("transition-transform duration-200", open && "rotate-180")}
          aria-hidden
        />
      </button>

      {open ? (
        <ul className="flex flex-col gap-1 pb-3 pl-1">
          {items.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="block py-2 text-sm normal-case text-[#e9f4f9]/80 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

type MobileNavMenuProps = {
  open: boolean;
  onClose: () => void;
  solutionsItems: NavMenuItem[];
  resourcesItems: NavMenuItem[];
};

export function MobileNavMenu({
  open,
  onClose,
  solutionsItems,
  resourcesItems,
}: MobileNavMenuProps) {
  if (!open) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        aria-label="Close menu"
        className="fixed inset-0 z-[998] bg-black/50 lg:hidden"
        onClick={onClose}
      />

      <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-[1001] overflow-hidden rounded-2xl border border-white/10 bg-[#2f2f2f]/98 shadow-[0_20px_48px_rgba(0,0,0,0.5)] backdrop-blur-md lg:hidden">
        <nav className="px-4 py-2">
          <MobileNavAccordion label="Solutions" items={solutionsItems} />
          <MobileNavAccordion label="Resources" items={resourcesItems} />

          <Link
            href="#"
            onClick={onClose}
            className="font-heading block border-b border-white/10 py-3.5 text-xs uppercase text-custom-white"
          >
            About Us
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="font-heading mt-4 mb-3 w-full rounded-md border border-custom-white px-3 py-2.5 text-xs uppercase text-custom-white transition-all duration-300 hover:bg-custom-white hover:text-secondary"
          >
            Request Demo
          </button>
        </nav>
      </div>
    </>
  );
}
