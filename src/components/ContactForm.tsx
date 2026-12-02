"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Send } from "lucide-react";
import { company } from "@/data/site";

const interests = ["Equipment Sales", "Rentals", "Service & Repairs", "Parts", "OSHA Forklift Certification", "Financing", "Other"];

// No backend is wired up: submitting opens the visitor's email client with the
// message pre-filled and addressed to the main office.
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      `Name: ${f.get("name")}`,
      `Company: ${f.get("company") || "-"}`,
      `Phone: ${f.get("phone")}`,
      `Email: ${f.get("email")}`,
      `Interested in: ${f.get("interest")}`,
      "",
      `${f.get("message")}`,
    ].join("\n");
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(`Quote request - ${f.get("interest")}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field = "w-full rounded-lg border border-navy-900/15 bg-white px-4 py-3 text-navy-900 outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/30";

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl bg-white p-6 shadow-xl sm:p-8">
      <h3 className="text-3xl font-extrabold uppercase text-navy-900">Request a Quote</h3>
      <p className="text-sm text-slate-600">We will reach out to you within 1 business day.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold text-navy-900">Name *<input name="name" required className={field} /></label>
        <label className="text-sm font-semibold text-navy-900">Company<input name="company" className={field} /></label>
        <label className="text-sm font-semibold text-navy-900">Phone *<input name="phone" type="tel" required className={field} /></label>
        <label className="text-sm font-semibold text-navy-900">Email *<input name="email" type="email" required className={field} /></label>
      </div>
      <label className="block text-sm font-semibold text-navy-900">
        I&apos;m interested in
        <select name="interest" className={field} defaultValue={interests[0]}>
          {interests.map((i) => <option key={i}>{i}</option>)}
        </select>
      </label>
      <label className="block text-sm font-semibold text-navy-900">
        Message *
        <textarea name="message" required rows={5} className={field} placeholder="Tell us what equipment or service you need…" />
      </label>
      <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} type="submit" className="inline-flex items-center gap-2 rounded-lg bg-brand px-7 py-3.5 font-extrabold uppercase tracking-wider text-white hover:bg-brand-dark">
        <Send size={18} /> Send Request
      </motion.button>
      {sent && <p role="status" className="text-sm font-semibold text-green-700">Your email app should open with your request. You can also call us at {company.phone}.</p>}
    </form>
  );
}
