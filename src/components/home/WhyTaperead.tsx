import Container from "../layout/Container";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../motion/Reveal";

const blocks = [
  {
    index: "01",
    title: "Market Foundations",
    description: "Build a clear understanding of how financial markets operate, price discovery mechanisms, and cross-asset flow.",
  },
  {
    index: "02",
    title: "Practical Thinking",
    description: "Move beyond theory through live interactive simulated trading labs, level-2 order book flow, and volatility Greeks.",
  },
  {
    index: "03",
    title: "Professional Perspective",
    description: "Develop the rigorous quantitative and analytical framework used by leading proprietary desks and investment banks.",
  },
];

export default function WhyTaperead() {
  return (
    <section id="why-taperead" className="scroll-mt-20 border-b border-navy/10 py-20 md:py-28 bg-cream">
      <Container className="flex flex-col gap-16">
        <Reveal>
          <SectionHeading title="Learn the market. Not just the terminology." size="lg" />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blocks.map((block, i) => (
            <Reveal key={block.index} delay={i * 90}>
              <div className="card-hover-effect flex h-full flex-col gap-6 rounded-xl border border-navy/10 bg-cream p-8 shadow-xs">
                <span className="font-display text-[42px] leading-none text-teal/40 font-bold">
                  {block.index}
                </span>
                <h3 className="font-display text-[21px] font-medium text-navy">{block.title}</h3>
                <p className="max-w-[32ch] text-[14.5px] leading-[1.75] text-slate">
                  {block.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
