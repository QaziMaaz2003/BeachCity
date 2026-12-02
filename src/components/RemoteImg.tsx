"use client";

import { useState } from "react";
import { photos, unsplash } from "@/data/site";

type Props = {
  src: string;
  alt: string;
  className?: string;
  /** Unsplash photo id used if the remote product image fails to load. */
  fallback?: string;
  contain?: boolean;
};

// Product images are loaded straight from the manufacturers' sites; if one is
// unavailable we fall back to a themed Unsplash photo so the layout never breaks.
export default function RemoteImg({ src, alt, className = "", fallback = photos.warehouse, contain = false }: Props) {
  const [failed, setFailed] = useState(false);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={failed ? unsplash(fallback, 600, 450) : src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${contain && !failed ? "object-contain" : "object-cover"} ${className}`}
    />
  );
}
