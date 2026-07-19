import Link from "next/link";
import { MapPin, Phone, Clock } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/SocialIcons";
import { CLINIC, SERVICES } from "@/lib/clinic";

export default function Footer() {
  return (
    <footer className="bg-maroon-900 text-rose-50">
      <div className="max-w-6xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <h3 className="font-serif-display text-xl text-white mb-3">
            Beauty &amp; Aesthetic Clinic
          </h3>
          <p className="text-sm text-rose-100/80 leading-relaxed">
            Advanced aesthetic treatments tailored to enhance your natural beauty, led by {CLINIC.owner}.
          </p>
          <div className="flex gap-3 mt-4">
            <a href={CLINIC.facebook} target="_blank" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-rose-500 transition-colors">
              <FacebookIcon size={16} />
            </a>
            <a href={CLINIC.instagram} target="_blank" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-rose-500 transition-colors">
              <InstagramIcon size={16} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Quick Links</h4>
          <ul className="space-y-2 text-sm text-rose-100/80">
            <li><Link href="/about" className="hover:text-white">About Us</Link></li>
            <li><Link href="/services" className="hover:text-white">Services</Link></li>
            <li><Link href="/deals" className="hover:text-white">Deals</Link></li>
            <li><Link href="/gallery" className="hover:text-white">Gallery</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Treatments</h4>
          <ul className="space-y-2 text-sm text-rose-100/80">
            {SERVICES.slice(0, 5).map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className="hover:text-white">{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Visit Us</h4>
          <ul className="space-y-3 text-sm text-rose-100/80">
            <li className="flex gap-2"><MapPin size={16} className="shrink-0 mt-0.5" /> {CLINIC.address}</li>
            <li className="flex gap-2"><Clock size={16} className="shrink-0 mt-0.5" /> {CLINIC.timing}</li>
            <li className="flex gap-2"><Phone size={16} className="shrink-0 mt-0.5" /> {CLINIC.phones.join(" | ")}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-rose-100/60">
        © {new Date().getFullYear()} Beauty &amp; Aesthetic Clinic by Beena Kanwal. All rights reserved.
      </div>
    </footer>
  );
}
