import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/layout/Container";
import InfoPanel from "@/components/contact/InfoPanel";
import EnquiryForm from "@/components/contact/EnquiryForm";
import Reveal from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Admissions & Contact",
  description:
    "Request comprehensive syllabus packages, speak with a desk advisor, or evaluate which Taperead Academy programme fits your career goals.",
  alternates: { canonical: "/contact" },
};

const faqs = [
  {
    q: "What is the time commitment required?",
    a: "Programmes require 6–8 hours per week including live seminar practicums, case study labs, and optional mentor office hours.",
  },
  {
    q: "Are the sessions recorded if I miss a live cohort?",
    a: "Yes. All live market breakdowns and lectures are recorded in high-definition with timestamped transcripts and code repository links.",
  },
  {
    q: "Can my employer sponsor my tuition?",
    a: "Yes. Over 40% of our learners receive corporate tuition assistance. We provide structured employer sponsorship invoice packages upon request.",
  },
  {
    q: "How do I know which track is right for me?",
    a: "Foundations is ideal for full-picture market literacy; Derivatives focuses on options/Greeks hedging; Quants is designed for algorithmic, data-driven strategy development.",
  },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="px-3 sm:px-6 lg:px-8 py-4 sm:py-8">
        <Container className="flex flex-col gap-10">
          <section className="rounded-[32px] border border-navy/10 bg-cream p-6 sm:p-10 md:p-14 shadow-xs">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 items-start">
              <InfoPanel />
              <EnquiryForm />
            </div>
          </section>

          {/* Admissions FAQs Bento Section */}
          <section>
            <Reveal>
              <div className="rounded-[32px] border border-navy/10 bg-cream p-8 sm:p-12 shadow-xs flex flex-col gap-8">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal/5 px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-teal-dark font-semibold">
                    Admissions Guidance
                  </span>
                  <h2 className="font-display text-[28px] sm:text-[36px] font-medium text-navy mt-2">
                    Frequently Asked Questions
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  {faqs.map((faq) => (
                    <div key={faq.q} className="card-hover-effect flex flex-col gap-2.5 rounded-2xl border border-navy/8 bg-cream-dim/40 p-6">
                      <h3 className="font-display text-[16.5px] font-bold text-navy">{faq.q}</h3>
                      <p className="text-[13.5px] leading-relaxed text-slate">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </section>
        </Container>
      </main>
      <Footer />
    </>
  );
}
