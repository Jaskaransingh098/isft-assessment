import Container from "../layout/Container";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../motion/Reveal";

const items = [
  {
    title: "Live Desk Sessions",
    description: "Real-time market analysis and breakdown with active institutional practitioners.",
  },
  {
    title: "Structured Curriculum",
    description: "A deliberate, rigorous progression from market structure through to execution.",
  },
  {
    title: "Simulated Market Labs",
    description: "Applied scenarios mirroring how trading floors evaluate order flow and non-linear risk.",
  },
  {
    title: "1-on-1 Practitioner Mentorship",
    description: "Personal career, strategy, and resume review from experienced financial market mentors.",
  },
];

export default function LearningExperience() {
  return (
    <section id="learning-experience" className="scroll-mt-20 border-b border-navy/10 py-20 md:py-28 bg-cream">
      <Container className="flex flex-col gap-16">
        <Reveal>
          <SectionHeading
            eyebrow="Learning Experience"
            title="A format built around how working professionals actually learn."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 80}>
              <div className="card-hover-effect flex flex-col gap-3 rounded-xl border border-navy/10 bg-cream p-8 shadow-xs">
                <span className="font-mono text-[11px] text-teal font-semibold">{String(i + 1).padStart(2, "0")} // MODULE DELIVERY</span>
                <h3 className="font-display text-[21px] font-medium text-navy">{item.title}</h3>
                <p className="max-w-[42ch] text-[14.5px] leading-[1.75] text-slate">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
