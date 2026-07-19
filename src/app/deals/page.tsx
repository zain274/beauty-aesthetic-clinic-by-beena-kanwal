import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { CLINIC } from "@/lib/clinic";
import dealsJson from "../../../data/deals.json";

type Deal = { id: string; img: string; title: string; price: string; note: string };
const DEALS = dealsJson as Deal[];

function waLink(dealTitle: string) {
  const num = "92" + CLINIC.phones[1].replace(/[^0-9]/g, "").replace(/^0/, "");
  const text = `Hi, I'm interested in the "${dealTitle}" deal. Please share more details.`;
  return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
}

export default function Deals() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <p className="text-rose-600 font-semibold tracking-widest text-xs uppercase mb-2">Limited Time</p>
        <h1 className="font-serif-display text-3xl md:text-4xl text-maroon-900">Deals &amp; Offers</h1>
        <p className="mt-3 text-maroon-900/60">
          Current packages and discounts — tap any deal to ask about it on WhatsApp.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {DEALS.map((d) => (
          <div key={d.id} className="rounded-2xl overflow-hidden border border-rose-100 bg-white flex flex-col">
            <div className="relative aspect-[4/5]">
              <Image src={d.img} alt={d.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
              <span className="absolute top-3 right-3 bg-rose-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                {d.price}
              </span>
            </div>
            <div className="p-5 flex flex-col flex-1">
              <h3 className="font-serif-display text-lg text-maroon-900 mb-1">{d.title}</h3>
              <p className="text-sm text-maroon-900/60 flex-1">{d.note}</p>
              <a
                href={waLink(d.title)}
                target="_blank"
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-rose-500 hover:bg-rose-600 transition-colors text-white text-sm font-semibold px-5 py-2.5"
              >
                <MessageCircle size={15} /> Ask on WhatsApp
              </a>
            </div>
          </div>
        ))}
      </div>

      <p className="text-center text-xs text-maroon-900/40 mt-12">
        Offers subject to change — confirm current pricing with the clinic before booking.{" "}
        <Link href="/contact" className="text-rose-600 underline">
          Or visit our Contact page
        </Link>
        .
      </p>
    </section>
  );
}
