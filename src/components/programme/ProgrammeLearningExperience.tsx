import Container from "../layout/Container";
import Reveal from "../motion/Reveal";

const items = [
  { num: "01", title: "Live Desk Instruction", desc: "Real-time market analysis with seasoned practitioners." },
  { num: "02", title: "Case-Based Labs", desc: "Evaluate historic and live market anomalies & trade journals." },
  { num: "03", title: "Interactive Simulations", desc: "Execute trades, manage Greeks, and calculate portfolio VaR." },
  { num: "04", title: "Structured Assignments", desc: "Practical modeling in Excel, Python, and terminal tools." },
  { num: "05", title: "Peer Cohort Network", desc: "Collaborate with motivated analysts, quants, and engineers." },
  { num: "06", title: "1-on-1 Mentor Guidance", desc: "Direct feedback on trading strategy, risk models, and careers." },
];

export default function ProgrammeLearningExperience() {
  return (
    <section className="px-3 sm:px-6 lg:px-8 py-16 md:py-24">
      <Container className="flex flex-col gap-12">
        <Reveal>
          <div className="flex flex-col gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal/5 px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-teal-dark font-semibold w-fit">
              Learning Delivery
            </span>
            <h2 className="font-display text-[32px] md:text-[42px] font-medium text-navy leading-[1.15]">
              How the programme is delivered.
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 40} className="flex">
              <div className="card-hover-effect flex w-full flex-col justify-between rounded-2xl border border-navy/10 bg-cream p-6 md:p-7 shadow-2xs">
                <span className="font-mono text-[11px] font-bold text-teal">
                  0{item.num} // DELIVERY
                </span>
                <div className="my-3">
                  <h3 className="font-display text-[18px] font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-slate mt-1">
                    {item.desc}
                  </p>
                </div>
                <div className="text-right text-slate-light font-mono text-[12px]">↗</div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
