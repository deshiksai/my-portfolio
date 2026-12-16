"use client";

import { type FC, type MouseEvent } from "react";
import { motion } from "motion/react";
import { SPRING_SNAPPY } from "@/animations/ui-animations";
import { goToAnchor } from "@/helpers/scroll-helpers";
import { type NavLinkProps } from "@/types/navigation-types";

export const NavLink: FC<NavLinkProps> = ({
  href,
  label,
  active,
  onClick,
}) => {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith("#")) {
      event.preventDefault();
      goToAnchor(href);
    }
    onClick?.();
  };

  return (
    <li className="relative max-md:w-full">
      <a
        href={href}
        onClick={handleClick}
        aria-current={active ? "page" : undefined}
        className={`relative block rounded-full px-4 py-1.5 text-sm transition-colors ${
          active ? "text-white" : "text-neutral-400 hover:text-white"
        }`}
      >
        {active && (
          <motion.span
            layoutId="active-nav"
            transition={SPRING_SNAPPY}
            className="absolute inset-0 -z-10 rounded-full border border-white/15 bg-white/[0.12]"
          />
        )}
        <span className="relative z-10">{label}</span>
      </a>
    </li>
  );
};
