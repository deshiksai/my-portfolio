"use client";

import { useState, type FC } from "react";
import { HireMeButton } from "@/components/navbar/hire-me-button";
import { MobileMenu } from "@/components/navbar/mobile-menu";
import { NavBrand } from "@/components/navbar/nav-brand";
import { NavLink } from "@/components/navbar/nav-link";
import {
  NAV_ITEMS,
  NAV_SCROLLED_AT,
} from "@/constants/navigation-constants";
import { useActiveSection } from "@/hooks/use-active-section";
import { useScrolled } from "@/hooks/use-scrolled";

export const Navbar: FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const scrolled = useScrolled(NAV_SCROLLED_AT);
  const active = useActiveSection();

  return (
    <header
      className={`reveal-down fixed inset-x-0 top-0 z-30 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-primary/70 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="c-space">
        <div className="flex items-center justify-between py-3.5">
          <NavBrand />

          <nav className="hidden md:flex">
            <ul className="relative z-20 flex items-center gap-1 rounded-full border border-white/10 bg-midnight/75 p-1.5 shadow-lg shadow-black/30 backdrop-blur-xl">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.href}
                  {...item}
                  active={active === item.href}
                />
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-4 sm:flex">
            <div className="hidden items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-neutral-300 lg:flex">
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 rounded-full bg-mint animate-ping opacity-75" />
                <span className="relative h-2 w-2 rounded-full bg-mint" />
              </span>
              <span>Open to internships</span>
            </div>
            <HireMeButton />
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="flex cursor-pointer text-neutral-300 hover:text-white md:hidden"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <img
              src={isOpen ? "/assets/close.svg" : "/assets/menu.svg"}
              className="h-6 w-6"
              alt=""
            />
          </button>
        </div>
      </div>

      <MobileMenu
        open={isOpen}
        active={active}
        onClose={() => setIsOpen(false)}
      />
    </header>
  );
};
