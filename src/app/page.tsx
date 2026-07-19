import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Sparkles, UserCheck, Wand2, ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICES, WHY_CHOOSE, CLINIC } from "@/lib/clinic";

const PROMOS = [
  { img: "/images/promo-hydrafacial-mehendi.png", title: "HydraFacial + 2 Sides Mehendi", note: "Only PKR 5,500 — deep cleansing, glowing skin." },
  { img: "/images/promo-prp.png", title: "Advanced PRP — 6 Sessions", note: "Only Rs. 25,000 with advance payment." },
  { img: "/images/promo-mothers-day.png", title: "Mother's Day Package", note: "HydraFacial, Peel & LED Therapy — Rs. 5,000." },
];

const FEATURES = [
  { icon: UserCheck, title: "Expert Doctors", desc: "Certified specialists" },
  { icon: Wand2, title: "Advanced Technology", desc: "Latest medical equipment" },
  { icon: ShieldCheck, title: "Safety First", desc: "FDA approved treatments" },
  { icon: Sparkles, title: "Personalized Care", desc: "Tailored to your needs" },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-white to-rose-50">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            <p className="text-rose-600 font-semibold tracking-widest text-xs uppercase mb-3">
              Unlock Your True Beauty
            </p>
            <h1 className="font-serif-display text-4xl md:text-5xl leading-tight text-maroon-900">
              Transform Your Skin With{" "}
              <span className="text-rose-500">Expert Care</span>
            </h1>
            <p className="mt-5 text-maroon-900/70 leading-relaxed max-w-md">
              Advanced aesthetic treatments tailored to enhance your natural beauty.
              Experience the art of transformation with safe, effective &amp; personalized care.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-rose-500 hover:bg-rose-600 transition-colors text-white text-sm font-semibold px-6 py-3"
              >
                Book Your Appointment <ArrowRight size={16} />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-rose-300 text-rose-600 hover:bg-rose-50 transition-colors text-sm font-semibold px-6 py-3"
              >
                Explore Treatments
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {FEATURES.map((f) => (
                <div key={f.title} className="flex items-start gap-2.5">
                  <span className="w-9 h-9 shrink-0 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center">
                    <f.icon size={16} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-maroon-900">{f.title}</p>
                    <p className="text-[11px] text-maroon-900/60">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-fade-up">
            <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl relative">
              <Image
                src="/images/promo-exosome-hair.png"
                alt="Beauty & Aesthetic Clinic by Beena Kanwal — full body laser hair removal treatment in progress"
                fill
                sizes="(max-width: 768px) 100vw, 480px"
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 max-w-[240px]">
              <span className="w-11 h-11 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 font-serif-display">
                B
              </span>
              <div>
                <p className="text-[11px] text-maroon-900/60">Expert Care by</p>
                <p className="text-sm font-semibold text-maroon-900">{CLINIC.owner}</p>
                <p className="text-[11px] text-maroon-900/60">Botox, Fillers &amp; Laser</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-rose-600 font-semibold tracking-widest text-xs uppercase mb-2">Our Services</p>
          <h2 className="font-serif-display text-3xl md:text-4xl text-maroon-900">Our Aesthetic Treatments</h2>
          <p className="mt-3 text-maroon-900/60">Advanced non-surgical treatments to bring out your natural glow</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.slice(0, 6).map((s) => (
            <div
              key={s.slug}
              id={s.slug}
              className="group rounded-2xl border border-rose-100 p-6 hover:shadow-lg hover:border-rose-200 transition-all bg-white"
            >
              <span className="w-12 h-12 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center mb-4 group-hover:bg-rose-500 group-hover:text-white transition-colors">
                <Sparkles size={20} />
              </span>
              <h3 className="font-semibold text-maroon-900 mb-1">{s.name}</h3>
              <p className="text-sm text-maroon-900/60">{s.description}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/services" className="inline-flex items-center gap-2 text-rose-600 font-semibold text-sm hover:text-rose-700">
            View all treatments <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="bg-rose-600 text-white">
        <div className="max-w-6xl mx-auto px-6 py-14 grid md:grid-cols-[1fr_auto] gap-10 items-center">
          <div>
            <h2 className="font-serif-display text-2xl md:text-3xl mb-5">Why Choose Our Clinic?</h2>
            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-3">
              {WHY_CHOOSE.map((w) => (
                <p key={w} className="flex items-center gap-2 text-sm text-rose-50">
                  <CheckCircle2 size={16} className="shrink-0" /> {w}
                </p>
              ))}
            </div>
          </div>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-full bg-white text-rose-600 font-semibold text-sm px-6 py-3 hover:bg-rose-50 transition-colors whitespace-nowrap"
          >
            Learn More About Us <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-rose-600 font-semibold tracking-widest text-xs uppercase mb-2">Current Offers</p>
          <h2 className="font-serif-display text-3xl text-maroon-900">Special Packages</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {PROMOS.map((p) => (
            <div key={p.title} className="rounded-2xl overflow-hidden border border-rose-100 bg-white">
              <div className="relative aspect-[4/5]">
                <Image src={p.img} alt={p.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
              </div>
              <div className="p-5">
                <h3 className="font-serif-display text-lg text-maroon-900 mb-1">{p.title}</h3>
                <p className="text-sm text-maroon-900/60">{p.note}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/deals" className="inline-flex items-center gap-2 text-rose-600 font-semibold text-sm hover:text-rose-700">
            View all deals &amp; offers <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
