import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import RecruiterMarquee from "@/components/home/RecruiterMarquee";
import TrustStrip from "@/components/home/TrustStrip";
import Introduction from "@/components/home/Introduction";
import FeaturedProgramme from "@/components/home/FeaturedProgramme";
import FacultyMentors from "@/components/home/FacultyMentors";
import IndustryPartners from "@/components/home/IndustryPartners";
import OutcomesAndImpact from "@/components/home/OutcomesAndImpact";
import WhyTaperead from "@/components/home/WhyTaperead";
import CareerTransition from "@/components/home/CareerTransition";
import LearningExperience from "@/components/home/LearningExperience";
import FinalCta from "@/components/home/FinalCta";

export const metadata: Metadata = {
  title: "Taperead Academy — Professional Financial Markets & Quantitative Trading",
  description:
    "Structured, practitioner-led education for professionals building high-conviction knowledge in market microstructure, macro rates, volatility strategies, and systematic quantitative finance.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <RecruiterMarquee />
        <TrustStrip />
        <Introduction />
        <FeaturedProgramme />
        <FacultyMentors />
        <IndustryPartners />
        <OutcomesAndImpact />
        <WhyTaperead />
        <CareerTransition />
        <LearningExperience />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
