"use client";

import { Heart } from "lucide-react";

export function TopHeartOrnament() {
  return (
    <div className="mb-5 flex items-center justify-center gap-3" aria-hidden="true">
      <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-champagne-gold/70 sm:w-14" />
      <Heart
        className="h-4 w-4 fill-primary-pink/35 text-primary-pink"
        strokeWidth={1.6}
      />
      <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-champagne-gold/70 sm:w-14" />
    </div>
  );
}

export function DateDivider({ dateText = "December 24" }) {
  return (
    <div className="my-7 flex items-center justify-center gap-3.5 sm:my-8">
      <span className="h-[1px] w-8 bg-champagne-gold/50 sm:w-12" aria-hidden="true" />
      <span className="font-serif text-sm italic tracking-[0.18em] text-deep-text/80 sm:text-base">
        {dateText}
      </span>
      <span className="h-[1px] w-8 bg-champagne-gold/50 sm:w-12" aria-hidden="true" />
    </div>
  );
}