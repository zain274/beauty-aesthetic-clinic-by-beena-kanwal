import { WHY_CHOOSE, CLINIC } from "@/lib/clinic";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-20">
      <p className="text-rose-600 font-semibold tracking-widest text-xs uppercase mb-2">About Us</p>
      <h1 className="font-serif-display text-3xl md:text-4xl text-maroon-900 mb-6">
        Care that puts your skin — and your confidence — first
      </h1>
      <div className="grid md:grid-cols-[1.2fr_1fr] gap-10">
        <div className="space-y-4 text-maroon-900/70 leading-relaxed">
          <p>
            {CLINIC.name} was founded on a simple belief: aesthetic care should be safe, personalized
            and delivered by people who genuinely care about your results. Based in Gulshan-e-Iqbal,
            Karachi, the clinic is led by {CLINIC.owner}, who specializes in Botox, fillers and laser
            treatments.
          </p>
          <p>
            Every treatment plan starts with a real consultation — understanding your skin, your goals,
            and what will actually work for you, rather than a one-size-fits-all approach. The clinic
            uses FDA-approved products and modern equipment across facials, laser hair removal, PRP,
            mesotherapy, chemical peels and acne scar treatments.
          </p>
          <p>
            Whether you&apos;re here for a quick glow-up before an event or a longer treatment course,
            the goal is the same: natural-looking results, delivered safely.
          </p>
        </div>
        <div className="rounded-2xl bg-rose-50 border border-rose-100 p-6 h-fit">
          <h2 className="font-serif-display text-lg text-maroon-900 mb-4">Why patients choose us</h2>
          <ul className="space-y-3">
            {WHY_CHOOSE.map((w) => (
              <li key={w} className="flex items-center gap-2 text-sm text-maroon-900/80">
                <CheckCircle2 size={16} className="text-rose-500 shrink-0" /> {w}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
