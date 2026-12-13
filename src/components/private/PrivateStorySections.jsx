"use client";

import { useState } from "react";
import { Heart, Camera, MailOpen } from "lucide-react";

export function OurStoryView({ chapters = [] }) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <p className="text-xs font-medium tracking-[0.22em] text-[#D99AAA] uppercase">
          CHAPTERS OF US
        </p>
        <h2 className="mt-2 font-serif text-3xl font-medium text-[#59434B] sm:text-4xl">
          Our Story
        </h2>
      </div>

      <div className="space-y-5">
        {chapters.map((chapter, idx) => (
          <article
            key={chapter.id || idx}
            className="rounded-3xl border border-[#D9BD91]/50 bg-white/90 p-6 shadow-sm sm:p-8"
          >
            <div className="flex items-center justify-between gap-2 text-xs text-[#D99AAA]">
              <span className="font-medium tracking-wider uppercase">
                {chapter.dateLabel || `Chapter 0${idx + 1}`}
              </span>
              <Heart className="h-3.5 w-3.5 fill-[#D99AAA]/70" />
            </div>
            <h3 className="mt-2 font-serif text-2xl font-medium text-[#59434B]">
              {chapter.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#59434B]/85 sm:text-base">
              {chapter.body}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

export function OurMemoriesView({ memories = [] }) {
  const [brokenMedia, setBrokenMedia] = useState({});

  function handleMediaError(id) {
    setBrokenMedia((prev) => ({ ...prev, [id]: true }));
  }

  return (
    <div className="space-y-7">
      <div className="text-center">
        <p className="text-xs font-medium tracking-[0.22em] text-[#D99AAA] uppercase">
          POLAROID KEEPSAKE
        </p>
        <h2 className="mt-2 font-serif text-3xl font-medium text-[#59434B] sm:text-4xl">
          Our Memories
        </h2>
        <p className="mx-auto mt-2 max-w-md text-xs text-[#59434B]/75 sm:text-sm">
          Small frames holding quiet moments that stayed close.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {memories.map((item, idx) => {
          const id = item.id || idx;
          const isVideo =
            item.type === "video" ||
            (typeof item.video === "string" && item.video.length > 0) ||
            (typeof item.image === "string" && /\.(mp4|webm|mov)$/i.test(item.image));

          const mediaSrc = isVideo ? item.video || item.image : item.image;
          const showFallback = !mediaSrc || brokenMedia[id];

          return (
            <figure
              key={id}
              className="group rounded-2xl border border-[#D9BD91]/55 bg-white p-3.5 pb-5 shadow-sm transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="relative aspect-4/4 w-full overflow-hidden rounded-xl border border-[#F5DCE3] bg-[#FFF9F5]">
                {showFallback ? (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-[#59434B]/60">
                    <Camera className="h-6 w-6 text-[#D99AAA]" />
                    <span className="text-xs">{item.caption || "Memory Frame"}</span>
                  </div>
                ) : isVideo ? (
                  <video
                    src={mediaSrc}
                    poster={item.poster}
                    controls
                    playsInline
                    preload="metadata"
                    onError={() => handleMediaError(id)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <img
                    src={mediaSrc}
                    alt={item.caption || "Fayroz memory"}
                    onError={() => handleMediaError(id)}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>

              <figcaption className="mt-3.5 px-1 text-center">
                <p className="font-serif text-base font-medium text-[#59434B]">
                  {item.caption}
                </p>
                {item.date ? (
                  <span className="mt-1 block text-xs text-[#59434B]/60">
                    {item.date}
                  </span>
                ) : null}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}

export function WordsFromHeartView({ letters = [] }) {
  const [selectedId, setSelectedId] = useState(letters[0]?.id || 0);
  const activeLetter =
    letters.find((l, idx) => (l.id || idx) === selectedId) || letters[0];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <p className="text-xs font-medium tracking-[0.22em] text-[#D99AAA] uppercase">
          PRIVATE LETTERS
        </p>
        <h2 className="mt-2 font-serif text-3xl font-medium text-[#59434B] sm:text-4xl">
          Words From My Heart
        </h2>
      </div>

      {letters.length > 1 ? (
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {letters.map((letter, idx) => {
            const id = letter.id || idx;
            const isSelected = id === (activeLetter?.id || 0);
            return (
              <button
                key={id}
                type="button"
                onClick={() => setSelectedId(id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-colors duration-150 ${
                  isSelected
                    ? "bg-[#D99AAA] text-white shadow-2xs"
                    : "border border-[#D9BD91]/60 bg-white/85 text-[#59434B] hover:bg-[#F5DCE3]/40"
                }`}
              >
                <MailOpen className="h-3.5 w-3.5" />
                <span>{letter.title || `Letter ${idx + 1}`}</span>
              </button>
            );
          })}
        </div>
      ) : null}

      {activeLetter ? (
        <div className="mx-auto max-w-2xl rounded-3xl border border-[#D9BD91]/55 bg-white/95 p-7 shadow-sm sm:p-10">
          <div className="flex items-center justify-between text-xs text-[#59434B]/60">
            <span>{activeLetter.salutation || "Dear Fayroz,"}</span>
            <span>{activeLetter.date || "December 24"}</span>
          </div>

          <h3 className="mt-4 font-serif text-2xl font-medium text-[#59434B]">
            {activeLetter.title}
          </h3>

          <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#59434B]/85 sm:text-base">
            {(Array.isArray(activeLetter.paragraphs)
              ? activeLetter.paragraphs
              : [activeLetter.body || ""]
            ).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="mt-6 border-t border-[#D9BD91]/35 pt-4 text-right font-serif text-base italic text-[#D99AAA]">
            {activeLetter.signOff || "With all my warmth,"}
          </div>
        </div>
      ) : null}
    </div>
  );
}