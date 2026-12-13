"use client";

import { useEffect, useState } from "react";
import { Cake, Sparkles, Flame, RotateCcw } from "lucide-react";

const CAIRO_TIME_ZONE = "Africa/Cairo";
const BIRTHDAY_MONTH = 12;
const BIRTHDAY_DAY = 24;
const TARGET_AGE = 17;

function getCairoParts(date = new Date()) {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: CAIRO_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const parts = {};
  for (const part of formatter.formatToParts(date)) {
    if (part.type !== "literal") {
      parts[part.type] = Number(part.value);
    }
  }
  return parts;
}

function cairoWallClockToUtcMs(year, month, day, hour = 0, minute = 0, second = 0) {
  let guess = Date.UTC(year, month - 1, day, hour, minute, second);
  for (let i = 0; i < 3; i += 1) {
    const p = getCairoParts(new Date(guess));
    const observed = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
    const desired = Date.UTC(year, month - 1, day, hour, minute, second);
    guess += desired - observed;
  }
  return guess;
}

function getBirthdayState(nowMs = Date.now()) {
  const cairo = getCairoParts(new Date(nowMs));
  const currentYear = cairo.year;

  const startOfDec24Ms = cairoWallClockToUtcMs(currentYear, BIRTHDAY_MONTH, BIRTHDAY_DAY, 0, 0, 0);
  const endOfDec24Ms = cairoWallClockToUtcMs(currentYear, BIRTHDAY_MONTH, BIRTHDAY_DAY + 1, 0, 0, 0);

  let age = 16;
  if (nowMs >= startOfDec24Ms) {
    age = currentYear >= 2026 ? TARGET_AGE : 16;
  }

  const isBirthdayDay = nowMs >= startOfDec24Ms && nowMs < endOfDec24Ms;

  let targetMs = startOfDec24Ms;
  if (nowMs >= endOfDec24Ms) {
    targetMs = cairoWallClockToUtcMs(currentYear + 1, BIRTHDAY_MONTH, BIRTHDAY_DAY, 0, 0, 0);
  }

  const diffMs = Math.max(0, targetMs - nowMs);
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    age,
    isBirthdayDay,
    days,
    hours,
    minutes,
    seconds,
  };
}

export default function BirthdayWonderlandSection({ content }) {
  const [countdown, setCountdown] = useState(() => getBirthdayState());
  const [candlesLit, setCandlesLit] = useState(true);
  const [wishMade, setWishMade] = useState(false);

  useEffect(() => {
    setCountdown(getBirthdayState());
    const timer = setInterval(() => {
      setCountdown(getBirthdayState());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  function handleBlowCandles() {
    setCandlesLit(false);
    setWishMade(true);
  }

  function handleRelightCandles() {
    setCandlesLit(true);
    setWishMade(false);
  }

  const timeUnits = [
    { label: "Days", value: countdown.days },
    { label: "Hours", value: countdown.hours },
    { label: "Minutes", value: countdown.minutes },
    { label: "Seconds", value: countdown.seconds },
  ];

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-[#D9BD91]/55 bg-white/90 p-6 text-center shadow-sm sm:p-9">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#F5DCE3]/60 px-4 py-1.5 text-xs font-medium text-[#59434B]">
          <Sparkles className="h-3.5 w-3.5 text-[#D99AAA]" />
          <span>Cairo Time (Africa/Cairo) • December 24</span>
        </div>

        <h2 className="mt-4 font-serif text-3xl font-medium text-[#59434B] sm:text-4xl">
          {countdown.isBirthdayDay
            ? content?.celebrationTitle || "Happy 17th Birthday, Fayroz!"
            : content?.countdownTitle || "Counting Down to Fayroz's 17th"}
        </h2>

        <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#59434B]/80">
          {countdown.isBirthdayDay
            ? content?.celebrationSubtitle ||
              "Midnight in Cairo has arrived — welcome to 17, surrounded by warmth and love."
            : `Currently celebrating ${countdown.age} — turning ${TARGET_AGE} at midnight on December 24 in Cairo.`}
        </p>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {timeUnits.map((unit) => (
            <div
              key={unit.label}
              className="rounded-2xl border border-[#D9BD91]/50 bg-[#FFF9F5] px-4 py-4"
            >
              <div className="font-serif text-3xl font-semibold text-[#59434B] sm:text-4xl">
                {String(unit.value).padStart(2, "0")}
              </div>
              <div className="mt-1 text-xs tracking-wider text-[#59434B]/65 uppercase">
                {unit.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-[#D9BD91]/55 bg-white/90 p-6 text-center shadow-sm sm:p-9">
        <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#F5DCE3]/70 text-[#D99AAA]">
          <Cake className="h-5 w-5" />
        </div>

        <h3 className="font-serif text-2xl font-medium text-[#59434B]">
          Interactive Birthday Cake
        </h3>
        <p className="mt-1.5 text-sm text-[#59434B]/75">
          {wishMade
            ? "Your birthday wish is held in the soft light of Fayroz's world."
            : "Make a quiet wish and blow out the candles for 17."}
        </p>

        <div className="mx-auto my-7 flex max-w-xs flex-col items-center">
          <div className="mb-1 flex items-end justify-center gap-4">
            {[0, 1, 2].map((candle) => (
              <div key={candle} className="flex flex-col items-center">
                {candlesLit ? (
                  <span
                    aria-hidden="true"
                    className="mb-1 h-4 w-2.5 animate-pulse rounded-full bg-[#D99AAA] shadow-[0_0_12px_rgba(217,154,170,0.85)]"
                  />
                ) : (
                  <span className="mb-1 h-4 w-2.5 text-[10px] text-[#59434B]/40">
                    ✦
                  </span>
                )}
                <span className="h-8 w-2.5 rounded-t-sm border border-[#D9BD91] bg-[#FFF9F5]" />
              </div>
            ))}
          </div>

          <div className="w-full rounded-t-2xl border border-[#D9BD91]/70 bg-[#F5DCE3] px-4 py-3 text-xs font-medium tracking-widest text-[#59434B] uppercase">
            17 • FAYROZ
          </div>
          <div className="w-full rounded-b-3xl border-x border-b border-[#D9BD91]/70 bg-white px-4 py-6 shadow-2xs">
            <span className="font-serif text-sm italic text-[#D99AAA]">
              December 24
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {candlesLit ? (
            <button
              type="button"
              onClick={handleBlowCandles}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D99AAA] px-6 py-3 text-sm font-medium text-white shadow-xs transition-colors duration-150 hover:bg-[#c88496]"
            >
              <Flame className="h-4 w-4" />
              <span>Blow Out Candles &amp; Make a Wish</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleRelightCandles}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D9BD91]/70 bg-white px-6 py-3 text-sm font-medium text-[#59434B] transition-colors duration-150 hover:bg-[#FFF9F5]"
            >
              <RotateCcw className="h-4 w-4 text-[#D99AAA]" />
              <span>Light Candles Again</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}