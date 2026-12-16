"use client";

import { type FC } from "react";
import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Projects } from "@/components/sections/projects";
import { Experiences } from "@/components/sections/experiences";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { CustomCursor } from "@/components/portfolio/custom-cursor";
import { FixedSpaceBackground } from "@/components/portfolio/fixed-space-background";
import { PageLoader } from "@/components/portfolio/page-loader";
import { GlobeLayer } from "@/components/globe/globe-layer";

export const HomePage: FC = () => (
  <>
    <CustomCursor />
    <FixedSpaceBackground />
    <PageLoader />
    <GlobeLayer />
    <div id="site-content" className="relative z-10 w-full">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Experiences />
      <Contact />
      <Footer />
    </div>
  </>
);
