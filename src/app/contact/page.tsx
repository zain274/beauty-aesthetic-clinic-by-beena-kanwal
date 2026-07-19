import { MapPin, Phone, Clock } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/SocialIcons";
import { CLINIC } from "@/lib/clinic";
import ContactForm from "@/components/ContactForm";

export default function Contact() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <p className="text-rose-600 font-semibold tracking-widest text-xs uppercase mb-2">Get In Touch</p>
        <h1 className="font-serif-display text-3xl md:text-4xl text-maroon-900">Book Your Appointment</h1>
        <p className="mt-3 text-maroon-900/60">
          Call, WhatsApp, or visit us — we&apos;ll help you find the right treatment.
        </p>
      </div>

      <div className="grid lg:grid-cols-[0.9fr_1fr_1fr] gap-8">
        <div className="space-y-6">
          <div className="rounded-2xl border border-rose-100 p-6 bg-white flex gap-4">
            <MapPin className="text-rose-500 shrink-0" />
            <div>
              <p className="font-semibold text-maroon-900 text-sm">Address</p>
              <p className="text-sm text-maroon-900/60">{CLINIC.address}</p>
            </div>
          </div>
          <div className="rounded-2xl border border-rose-100 p-6 bg-white flex gap-4">
            <Clock className="text-rose-500 shrink-0" />
            <div>
              <p className="font-semibold text-maroon-900 text-sm">Timing</p>
              <p className="text-sm text-maroon-900/60">{CLINIC.timing}</p>
            </div>
          </div>
          <div className="rounded-2xl border border-rose-100 p-6 bg-white flex gap-4">
            <Phone className="text-rose-500 shrink-0" />
            <div>
              <p className="font-semibold text-maroon-900 text-sm">Phone / WhatsApp</p>
              <p className="text-sm text-maroon-900/60">{CLINIC.phones.join(" | ")}</p>
            </div>
          </div>
          <div className="rounded-2xl border border-rose-100 p-6 bg-white flex gap-4">
            <div className="flex gap-3">
              <a href={CLINIC.facebook} target="_blank" className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center hover:bg-rose-500 hover:text-white transition-colors">
                <FacebookIcon size={16} />
              </a>
              <a href={CLINIC.instagram} target="_blank" className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center hover:bg-rose-500 hover:text-white transition-colors">
                <InstagramIcon size={16} />
              </a>
            </div>
            <div>
              <p className="font-semibold text-maroon-900 text-sm">Follow Us</p>
              <p className="text-sm text-maroon-900/60">Facebook &amp; Instagram</p>
            </div>
          </div>
        </div>

        <ContactForm />

        <div className="rounded-2xl overflow-hidden border border-rose-100 min-h-[320px]">
          <iframe
            title="Clinic location"
            src="https://www.google.com/maps?q=Beauty+%26+Aesthetic+Clinic+By+Beena+Kanwal+Gulshan-e-Iqbal+Karachi&output=embed"
            className="w-full h-full min-h-[320px]"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
