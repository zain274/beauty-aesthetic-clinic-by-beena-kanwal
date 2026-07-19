import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/clinic";

export default function Services() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <p className="text-rose-600 font-semibold tracking-widest text-xs uppercase mb-2">Our Services</p>
        <h1 className="font-serif-display text-3xl md:text-4xl text-maroon-900">All Treatments</h1>
        <p className="mt-3 text-maroon-900/60">
          Every treatment starts with a consultation so we can tailor it to your skin.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {SERVICES.map((s) => (
          <div key={s.slug} id={s.slug} className="rounded-2xl border border-rose-100 p-7 bg-white scroll-mt-24">
            <p className="text-rose-500 text-xs font-semibold uppercase tracking-widest mb-1">{s.tagline}</p>
            <h2 className="font-serif-display text-xl text-maroon-900 mb-3">{s.name}</h2>
            <p className="text-sm text-maroon-900/60 mb-4">{s.description}</p>
            <ul className="space-y-2">
              {s.bullets.map((b) => (
                <li key={b} className="flex items-center gap-2 text-sm text-maroon-900/80">
                  <CheckCircle2 size={15} className="text-rose-500 shrink-0" /> {b}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="text-center mt-14">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-rose-500 hover:bg-rose-600 transition-colors text-white text-sm font-semibold px-6 py-3"
        >
          Book a Consultation <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
