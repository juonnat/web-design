import Reveal from "@/components/Reveal";
import { Accordion } from "@/components/ui/accordion";

const ITEMS = [
  {
    id: "cost",
    title: "How much does a driveway or house wash cost?",
    content:
      "Most single driveways run $150–$300 and a full house wash runs $250–$450, depending on size and how much buildup there is. We confirm the exact price on-site — never a blind quote over the phone.",
  },
  {
    id: "safe",
    title: "Is soft washing safe for my siding, roof, and plants?",
    content:
      "Yes. Soft washing uses low pressure and a cleaning solution, not brute force — it's the right method for siding, shingles, and anything pressure could damage. We cover nearby plants and rinse them down after.",
  },
  {
    id: "duration",
    title: "How long does a job take?",
    content:
      "A driveway or patio is usually 30–60 minutes. A full house wash is 1–2 hours. Roofs and gutters depend on size, but we'll give you a real estimate before we start, not after.",
  },
  {
    id: "logistics",
    title: "Do I need to be home, or provide water and power?",
    content:
      "You don't need to be home for most jobs — just clear access to an outdoor water spigot. We bring our own equipment and power; we'll ask if anything's different for your property when we schedule.",
  },
  {
    id: "rain",
    title: "What happens if it rains on my scheduled day?",
    content:
      "We reschedule at no charge. Light rain after a soft wash isn't a problem, but we won't start a job in bad weather — we'll call ahead if the forecast looks rough.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="section py-20 md:py-28">
      <Reveal>
        <p className="voice-label text-[11px] text-slate">Questions</p>
        <h2 className="mt-3 text-[clamp(2rem,5vw,3rem)] font-extrabold leading-[0.95] tracking-tight text-navy">
          What people actually ask.
        </h2>
      </Reveal>

      <Reveal delay={0.08} className="mt-12 max-w-2xl md:mt-16">
        <Accordion items={ITEMS} defaultOpen={["cost"]} />
      </Reveal>
    </section>
  );
}
