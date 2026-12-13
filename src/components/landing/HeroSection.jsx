"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Heart, MessageCircleHeart } from "lucide-react";
import { FadeUp, GentleScaleIn } from "@/components/animations/MotionPrimitives";

export default function HeroSection() {
  const router = useRouter();

  useEffect(() => {
    router.prefetch("/our-story");
    router.prefetch("/leave-a-message");
  }, [router]);

  function handleOpenSurprise(e) {
    e.preventDefault();
    router.push("/our-story");
  }

  function handleOpenMessage(e) {
    e.preventDefault();
    router.push("/leave-a-message");
  }

  return (
    <section className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mx-auto flex max-w-md flex-col items-center">
        <GentleScaleIn delay={0.05}>
          <div className="mb-5 flex items-center justify-center text-[#D99AAA]">
            <Heart className="h-4 w-4 fill-[#D99AAA]/80" />
          </div>
        </GentleScaleIn>

        <FadeUp delay={0.1} yOffset={8}>
          <p className="text-[11px] font-medium tracking-[0.26em] text-[#59434B]/65 uppercase">
            A SPECIAL DAY FOR SOMEONE SPECIAL
          </p>
        </FadeUp>

        <FadeUp delay={0.15} yOffset={10}>
          <h1 className="mt-4 font-serif text-4xl leading-tight font-medium text-[#59434B] sm:text-5xl">
            Happy Birthday,
            <span className="block">Fayroz</span>
          </h1>
        </FadeUp>

        <FadeUp delay={0.2} yOffset={8}>
          <p className="mt-4 text-sm leading-relaxed text-[#59434B]/80 sm:text-base">
            A little world, created with love, just for you.
          </p>
        </FadeUp>

        <FadeUp delay={0.24} yOffset={8}>
          <div className="mt-6 flex items-center justify-center gap-3 text-xs italic text-[#D99AAA]">
            <span className="h-px w-8 bg-[#D9BD91]/70" />
            <span>December 24</span>
            <span className="h-px w-8 bg-[#D9BD91]/70" />
          </div>
        </FadeUp>

        <FadeUp delay={0.28} yOffset={8}>
          <div className="relative z-20 mt-8 flex flex-col items-center gap-3.5">
            <button
              type="button"
              onClick={handleOpenSurprise}
              className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#F5DCE3] px-7 py-3 text-sm font-medium text-[#59434B] shadow-xs transition-colors duration-150 hover:bg-[#D99AAA] hover:text-white"
            >
              Open Your Surprise →
            </button>

            <button
              type="button"
              onClick={handleOpenMessage}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D9BD91]/60 bg-white/80 px-5 py-2 text-xs font-medium text-[#59434B]/85 shadow-2xs transition-colors duration-150 hover:border-[#D99AAA] hover:bg-[#F5DCE3]/35 hover:text-[#59434B]"
            >
              <MessageCircleHeart className="h-3.5 w-3.5 text-[#D99AAA]" />
              <span>Leave a Birthday Message</span>
            </button>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}