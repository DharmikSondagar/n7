"use client";

import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import Link from "next/link";
import { useEffect, useState } from "react";

import { MobileNavMenu } from "@/components/layout/navbar/mobile-nav-menu";
import {
  resourcesMenuItems,
  solutionsMenuItems,
} from "@/components/layout/navbar/navbar-data";
import { NavbarDropdown } from "@/components/layout/navbar/navbar-dropdown";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    }

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleEscape);
    };
  }, [mobileOpen]);

  return (
    <header className="fixed top-4 left-1/2 z-[999] w-[calc(100%-2.5rem)] max-w-[716.45px] -translate-x-1/2 sm:top-[31px]">
      <div className="relative z-[1002] rounded-2xl bg-[#2F2F2FB2] px-3 py-2 backdrop-blur-md sm:rounded-md sm:px-2.5 sm:py-[9px]">
        <div className="relative z-[1002] flex items-center justify-between gap-3">
          <Link
            href="/"
            className="shrink-0 text-2xl font-medium leading-[120%] text-custom-white"
          >
            N7
          </Link>

          <div className="flex items-center gap-3 sm:gap-4 lg:gap-20">
            <nav
              className="font-heading hidden items-center gap-5 text-xs uppercase text-custom-white lg:flex"
              aria-label="Main"
            >
              <NavbarDropdown label="Solutions" items={solutionsMenuItems} />
              <NavbarDropdown
                label="Resources"
                items={resourcesMenuItems}
                align="right"
              />
              <Link href="#" className="transition-opacity hover:opacity-80">
                About Us
              </Link>
            </nav>

            <button
              type="button"
              className="font-heading hidden rounded-[6px] border border-custom-white px-3 py-[5px] text-xs uppercase text-custom-white transition-all duration-300 hover:bg-custom-white hover:text-secondary sm:inline-flex justify-center sm:min-w-[140px] lg:min-w-[161px] lg:justify-center cursor-pointer"
            >
              Request Demo
            </button>

            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex size-9 items-center justify-center rounded-md text-custom-white transition-colors hover:bg-white/10 lg:hidden"
              onClick={() => setMobileOpen((current) => !current)}
            >
              {mobileOpen ? (
                <CloseIcon sx={{ fontSize: 22 }} />
              ) : (
                <MenuIcon sx={{ fontSize: 22 }} />
              )}
            </button>
          </div>
        </div>

        <MobileNavMenu
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          solutionsItems={solutionsMenuItems}
          resourcesItems={resourcesMenuItems}
        />
      </div>
    </header>
  );
}
