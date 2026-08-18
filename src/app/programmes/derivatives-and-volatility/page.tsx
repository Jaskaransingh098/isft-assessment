import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProgrammeHero from "@/components/programme/ProgrammeHero";
import ProgrammeOverview from "@/components/programme/ProgrammeOverview";
import Curriculum from "@/components/programme/Curriculum";
import WhatYouWillDevelop from "@/components/programme/WhatYouWillDevelop";
import WhoThisIsFor from "@/components/programme/WhoThisIsFor";
import ProgrammeLearningExperience from "@/components/programme/ProgrammeLearningExperience";
import ProgrammeFinalCta from "@/components/programme/ProgrammeFinalCta";
import { PROGRAMMES } from "@/data/programmes";

const programme = PROGRAMMES[1];

export const metadata: Metadata = {
  title: "Applied Derivatives & Volatility Masterclass",
  description:
    "An advanced 8-week deep dive into options pricing theory, high-order Greeks, implied volatility surfaces, skew dynamics, and structured institutional hedging.",
  alternates: { canonical: "/programmes/derivatives-and-volatility" },
};

export default function DerivativesVolatilityPage() {
  return (
    <>
      <Navbar />
      <main>
        <ProgrammeHero programme={programme} />
        <ProgrammeOverview programme={programme} />
        <Curriculum programme={programme} />
        <WhatYouWillDevelop programme={programme} />
        <WhoThisIsFor programme={programme} />
        <ProgrammeLearningExperience />
        <ProgrammeFinalCta />
      </main>
      <Footer />
    </>
  );
}
