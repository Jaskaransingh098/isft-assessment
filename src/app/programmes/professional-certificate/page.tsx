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

const programme = PROGRAMMES[0];

export const metadata: Metadata = {
  title: "Professional Certificate in Financial Markets",
  description:
    "A structured 12-week programme for professionals who want to understand financial markets through a practical, analytical and industry-oriented curriculum.",
  alternates: { canonical: "/programmes/professional-certificate" },
};

export default function ProgrammePage() {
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
