"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, Phone, MapPin, Clock } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/SocialIcons";
import { CLINIC } from "@/lib/clinic";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/deals", label: "Deals" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden md:flex items-center justify-between bg-rose-700 text-rose-50 text-xs px-8 py-2">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5">
            <MapPin size={14} /> {CLINIC.address}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={14} /> {CLINIC.timing}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <Phone size={14} /> {CLINIC.phones.join(" | ")}
          </span>
          <a href={CLINIC.facebook} target="_blank" className="hover:text-white">
            <FacebookIcon size={14} />
          </a>
          <a href={CLINIC.instagram} target="_blank" className="hover:text-white">
            <InstagramIcon size={14} />
          </a>
        </div>
      </div>

      <div className="bg-white/95 backdrop-blur border-b border-rose-100 px-6 md:px-8 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="w-11 h-11 rounded-full overflow-hidden shrink-0 shadow-sm">
            <Image src="/images/logo.png" alt={CLINIC.name} width={44} height={44} className="w-full h-full object-cover" />
          </span>
          <span className="font-serif-display leading-tight">
            <span className="block text-rose-600 text-base">Beauty &amp; Aesthetic Clinic</span>
            <span className="block text-[11px] tracking-widest uppercase text-maroon-900">
              by Beena Kanwal
            </span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-maroon-900">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-rose-600 transition-colors">
              {l.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="hidden md:inline-flex items-center rounded-full bg-rose-500 hover:bg-rose-600 transition-colors text-white text-sm font-semibold px-5 py-2.5"
        >
          Book Appointment
        </Link>

        <button className="md:hidden text-maroon-900" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav className="md:hidden bg-white border-b border-rose-100 px-6 py-4 flex flex-col gap-4 text-maroon-900 text-sm font-medium">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="inline-flex justify-center rounded-full bg-rose-500 text-white font-semibold px-5 py-2.5"
          >
            Book Appointment
          </Link>
        </nav>
      )}
    </header>
  );
}
