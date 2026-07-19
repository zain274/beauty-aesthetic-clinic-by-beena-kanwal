import Image from "next/image";

const GALLERY = [
  { img: "/images/gallery-acne-1.png", title: "Acne Treatment", note: "Before & after results" },
  { img: "/images/gallery-acne-2.png", title: "Acne Treatment", note: "Results after a 3-month course" },
  { img: "/images/gallery-mole-removal.png", title: "Mole Removal", note: "Before & after — clear, confident skin" },
  { img: "/images/promo-mothers-day.png", title: "Mother's Day Package", note: "HydraFacial, Chemical Peel & LED Therapy" },
  { img: "/images/promo-hydrate-summer.png", title: "Clinical Facial", note: "Summer hydration treatment" },
];

export default function Gallery() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <p className="text-rose-600 font-semibold tracking-widest text-xs uppercase mb-2">Real Results</p>
        <h1 className="font-serif-display text-3xl md:text-4xl text-maroon-900">Before &amp; After Gallery</h1>
        <p className="mt-3 text-maroon-900/60">
          A glimpse of the transformations and treatments our patients have trusted us with.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-8">
        {GALLERY.map((g) => (
          <div key={g.img} className="rounded-2xl border border-rose-100 overflow-hidden bg-white">
            <div className="relative aspect-square bg-rose-50">
              <Image src={g.img} alt={g.title} fill sizes="(max-width: 768px) 100vw, 480px" className="object-cover" />
            </div>
            <div className="p-5">
              <h3 className="font-serif-display text-lg text-maroon-900">{g.title}</h3>
              <p className="text-sm text-maroon-900/60">{g.note}</p>
            </div>
          </div>
        ))}
      </div>

      <p className="text-center text-xs text-maroon-900/40 mt-10">
        Individual results vary. Photos representative of real patient outcomes at our clinic.
      </p>
    </section>
  );
}
