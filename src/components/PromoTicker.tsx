import Link from "next/link";
import { Megaphone, Sparkles } from "lucide-react";
import { promoLines } from "@/data/site";

/** Scrolling strip of current offers, shown directly under the navbar on the home page. */
export default function PromoTicker() {
  const items = [...promoLines, ...promoLines];
  return (
    <div className="relative flex h-11 items-center overflow-hidden bg-gradient-to-r from-brand-dark via-brand to-sky-500 text-white" role="region" aria-label="Current promotions">
      <div className="relative z-10 flex h-full shrink-0 items-center gap-2 bg-tailift px-3 text-[11px] font-extrabold uppercase tracking-widest shadow-[6px_0_12px_rgba(0,0,0,0.25)] sm:px-5 sm:text-xs">
        <Megaphone size={16} className="animate-pulse" />
        <span className="hidden sm:inline">Limited-Time Offers</span>
        <span className="sm:hidden">Offers</span>
      </div>
      <div className="min-w-0 flex-1 overflow-hidden">
        <ul className="animate-marquee flex w-max items-center">
          {items.map((p, i) => (
            <li key={i} className="flex shrink-0 items-center" aria-hidden={i >= promoLines.length}>
              <Link href={p.href} tabIndex={i >= promoLines.length ? -1 : undefined} className="flex items-center gap-2 px-5 text-sm font-semibold hover:underline">
                <span className="rounded bg-white/20 px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wider">{p.tag}</span>
                {p.text}
              </Link>
              <Sparkles size={14} className="text-sky-200" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
