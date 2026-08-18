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

const programme = PROGRAMMES[2];

export const metadata: Metadata = {
  title: "Quantitative Trading & Systematic Strategies",
  description:
    "A 10-week intensive curriculum for quantitative developers and algorithmic traders covering statistical arbitrage, order book microstructure, factor models, and risk parity.",
  alternates: { canonical: "/programmes/quantitative-trading" },
};

export default function QuantitativeTradingPage() {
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
