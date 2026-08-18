import Container from "../layout/Container";
import Reveal from "../motion/Reveal";

const items = [
  {
    index: "01",
    tag: "Practitioner-Led",
    title: "Live Desk Mentorship",
    description: "Learn directly through active institutional trading and research perspectives.",
  },
  {
    index: "02",
    tag: "Market-Focused",
    title: "Order Flow Microstructure",
    description: "Understand price formation, liquidity dynamics, and cross-asset flow.",
  },
  {
    index: "03",
    tag: "Structured",
    title: "Connected Curriculum",
    description: "A progressive 6-module framework linking macro rates to non-linear derivatives.",
  },
  {
    index: "04",
    tag: "Career-Oriented",
    title: "1-on-1 Desk Placement",
    description: "Designed for working professionals preparing their transition into finance.",
  },
];

export default function TrustStrip() {
  return (
    <section className="px-2 sm:px-4 lg:px-6 py-8">
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {items.map((item) => (
              <div
                key={item.index}
                className="card-hover-effect flex flex-col justify-between rounded-2xl border border-navy/10 bg-cream p-6 shadow-2xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold text-teal">
                    {item.index}
                  </span>
                  <span className="rounded-full bg-navy/5 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate font-medium">
                    {item.tag}
                  </span>
                </div>
                <div className="my-4 flex flex-col gap-1.5">
                  <h3 className="font-display text-[17px] font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-slate">
                    {item.description}
                  </p>
                </div>
                <div className="text-right text-[12px] text-slate-light font-mono">
                  ↗
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
