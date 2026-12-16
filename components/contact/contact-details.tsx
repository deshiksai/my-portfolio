"use client";

import { type FC } from "react";
import { motion } from "motion/react";
import { revealProps } from "@/animations/scroll-animations";
import {
  CONTACT_EMAIL,
  HERO_LOCATION,
} from "@/constants/portfolio-constants";
import { ContactInfoCard } from "./contact-info-card";

export const ContactDetails: FC = () => (
  <motion.div {...revealProps()} className="lg:col-span-5">
    <p className="text-eyebrow">Let&apos;s Connect</p>
    <h2 className="text-heading mt-3">
      Open to internships &amp;{" "}
      <span className="text-gradient">collaborations.</span>
    </h2>
    <p className="mt-4 leading-relaxed text-neutral-400">
      Interested in AI/ML internships, student projects, or learning
      opportunities? Feel free to send a message or reach out by email.
    </p>

    <div className="mt-8 space-y-4">
      <ContactInfoCard
        icon="✉"
        label="Email"
        value={CONTACT_EMAIL}
        href={`mailto:${CONTACT_EMAIL}`}
        gradient="from-coral/30 to-lavender/30"
      />
      <ContactInfoCard
        icon="⌖"
        label="Based In"
        value={`${HERO_LOCATION} · Open to internships`}
        gradient="from-aqua/30 to-mint/30"
      />
      <ContactInfoCard
        icon="🎓"
        label="Education"
        value="B.Tech CSE (3rd Year) · SRIT"
        gradient="from-royal/30 to-fuchsia/30"
      />
    </div>
  </motion.div>
);
