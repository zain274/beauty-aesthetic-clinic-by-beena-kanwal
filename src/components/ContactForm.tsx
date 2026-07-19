"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { SERVICES, CLINIC } from "@/lib/clinic";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(SERVICES[0].name);
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const waNumber = CLINIC.phones[1].replace(/[^0-9]/g, ""); // 0330-4325369 -> digits
    const intlNumber = "92" + waNumber.replace(/^0/, "");
    const text = [
      `Hi, I'd like to book an appointment.`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      message ? `Message: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    const url = `https://wa.me/${intlNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-rose-100 bg-white p-6 space-y-4">
      <h2 className="font-serif-display text-lg text-maroon-900">Send us a message</h2>

      <div>
        <label className="block text-xs font-semibold text-maroon-900/70 mb-1.5">Full name</label>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-300"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-maroon-900/70 mb-1.5">Phone number</label>
        <input
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="03xx-xxxxxxx"
          className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-300"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-maroon-900/70 mb-1.5">Interested in</label>
        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-300 bg-white"
        >
          {SERVICES.map((s) => (
            <option key={s.slug} value={s.name}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-maroon-900/70 mb-1.5">Message (optional)</label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          placeholder="Preferred day/time, questions, etc."
          className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-300 resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-rose-500 hover:bg-rose-600 transition-colors text-white text-sm font-semibold px-6 py-3"
      >
        Send via WhatsApp <Send size={15} />
      </button>
      <p className="text-[11px] text-maroon-900/40 text-center">
        Opens WhatsApp with your details pre-filled — nothing is sent until you tap Send there.
      </p>
    </form>
  );
}
