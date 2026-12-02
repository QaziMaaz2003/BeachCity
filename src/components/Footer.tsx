import Link from "next/link";
import { Clock, Forklift, Mail, MapPin, Phone } from "lucide-react";
import { company, locations, navItems } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white/75">
      <div className="hazard-stripes h-2" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand text-white"><Forklift size={26} /></span>
            <span className="font-display text-2xl font-extrabold uppercase text-white">Beach City Lift</span>
          </div>
          <p className="text-sm leading-relaxed">
            Serving Orange County and Los Angeles since {company.since} with new and used forklifts, aerial lifts and tractors, rentals, repairs and OSHA forklift training.
          </p>
          <div className="mt-5 flex gap-4 text-sm font-semibold">
            <a href={company.social.youtube} target="_blank" rel="noreferrer" className="hover:text-brand-light">YouTube</a>
            <a href={company.social.instagram} target="_blank" rel="noreferrer" className="hover:text-brand-light">Instagram</a>
            <a href={company.social.tiktok} target="_blank" rel="noreferrer" className="hover:text-brand-light">TikTok</a>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-xl font-bold uppercase text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {navItems.map((n) => (
              <li key={n.label}>
                <Link href={n.href} className="transition hover:pl-2 hover:text-brand-light">{n.label}</Link>
                {n.children && (
                  <ul className="ml-4 mt-1 space-y-1 border-l border-white/10 pl-3">
                    {n.children.map((c) => (
                      <li key={c.href}><Link href={c.href} className="text-white/60 hover:text-brand-light">{c.label}</Link></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xl font-bold uppercase text-white">Business Hours</h3>
          <ul className="space-y-2 text-sm">
            {company.hours.map((h) => (
              <li key={h.day} className="flex items-start gap-2">
                <Clock size={15} className="mt-0.5 shrink-0 text-brand-light" />
                <span><strong className="text-white">{h.day}:</strong> {h.time}</span>
              </li>
            ))}
          </ul>
          <a href={company.phoneHref} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 font-extrabold uppercase text-white transition hover:bg-brand-dark">
            <Phone size={16} /> Call Now
          </a>
        </div>

        <div>
          <h3 className="mb-4 text-xl font-bold uppercase text-white">Business Locations</h3>
          <ul className="space-y-4 text-sm">
            {locations.map((l) => (
              <li key={l.name} className="flex items-start gap-2">
                <MapPin size={15} className="mt-0.5 shrink-0 text-brand-light" />
                <span>
                  <strong className="text-white">{l.name}</strong><br />
                  {l.address}<br />
                  <a href={`tel:${l.phone.replace(/[^\d+]/g, "")}`} className="hover:text-brand-light">{l.phone}</a>
                </span>
              </li>
            ))}
            <li className="flex items-center gap-2"><Mail size={15} className="text-brand-light" /><a href={`mailto:${company.email}`} className="hover:text-brand-light">{company.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Beach City Lift, Inc. All rights reserved. Product imagery and names belong to their respective manufacturers (Tailift, JLG, TYM).
      </div>
    </footer>
  );
}
