"use client";

import { type FC, type MouseEvent } from "react";
import { goToAnchor } from "@/helpers/scroll-helpers";
import { type HireMeButtonProps } from "@/types/navigation-types";
import { ArrowIcon } from "./arrow-icon";

export const HireMeButton: FC<HireMeButtonProps> = ({ onClick, full }) => {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    goToAnchor("#contact");
    onClick?.();
  };

  return (
    <a
      href="#contact"
      onClick={handleClick}
      className={`group relative inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-primary shadow-lg shadow-white/10 transition-all hover:bg-neutral-100 ${
        full ? "w-full justify-between" : ""
      }`}
    >
      <span>Hire Me</span>
      <span className="transition-transform duration-300 group-hover:translate-x-0.5">
        <ArrowIcon />
      </span>
    </a>
  );
};
