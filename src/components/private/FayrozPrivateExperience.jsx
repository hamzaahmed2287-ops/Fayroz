"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BookHeart,
  Camera,
  Feather,
  Cake,
  MessageCircleHeart,
  LogOut,
  Home,
} from "lucide-react";
import { signOutFayroz } from "@/lib/firebase-auth";
import * as StoryContentModule from "@/content/story";
import * as MemoriesContentModule from "@/content/memories";
import * as LettersContentModule from "@/content/letters";
import * as BirthdayContentModule from "@/content/birthday";
import {
  OurStoryView,
  OurMemoriesView,
  WordsFromHeartView,
} from "@/components/private/PrivateStorySections";
import BirthdayWonderlandSection from "@/components/private/BirthdayWonderlandSection";
import MessagesForFayrozSection from "@/components/private/MessagesForFayrozSection";

const DEFAULT_CHAPTERS = [
  {
    id: "ch-1",
    dateLabel: "Beginning",
    title: "Where Everything Started Quietly",
    body: "Some stories arrive softly like morning light, turning ordinary days into something worth keeping forever.",
  },
  {
    id: "ch-2",
    dateLabel: "Growing Closer",
    title: "The Little Moments That Stayed",
    body: "Every shared laugh, gentle conversation, and thoughtful detail built a warmth that feels uniquely yours, Fayroz.",
  },
];

const DEFAULT_MEMORIES = [
  {
    id: "mem-1",
    image: "/images/memories/memory-1.jpg",
    caption: "A favorite quiet moment",
    date: "December",
  },
  {
    id: "mem-2",
    image: "/images/memories/memory-2.jpg",
    caption: "Soft sunlight & laughter",
    date: "Keepsake",
  },
  {
    id: "mem-3",
    image: "/images/memories/memory-3.jpg",
    caption: "Held close for Fayroz",
    date: "Always",
  },
];

const DEFAULT_LETTERS = [
  {
    id: "letter-1",
    title: "For Your 17th",
    salutation: "Dear Fayroz,",
    date: "December 24",
    paragraphs: [
      "As you step into 17, I hope this year brings you gentle mornings, genuine peace, and every soft dream your heart holds.",
      "You deserve a world that treats you with the same kindness and grace you bring around you.",
    ],
    signOff: "With warmest wishes,",
  },
];

const DEFAULT_BIRTHDAY = {
  countdownTitle: "Counting Down to Fayroz's 17th",
  celebrationTitle: "Happy 17th Birthday, Fayroz!",
  celebrationSubtitle:
    "Midnight in Cairo has arrived — welcome to 17, surrounded by warmth and love.",
};

function resolveChapters() {
  const raw =
    StoryContentModule.storyChapters ||
    StoryContentModule.chapters ||
    StoryContentModule.default?.chapters ||
    StoryContentModule.default;
  return Array.isArray(raw) && raw.length > 0 ? raw : DEFAULT_CHAPTERS;
}

function resolveMemories() {
  const raw =
    MemoriesContentModule.memoriesList ||
    MemoriesContentModule.memories ||
    MemoriesContentModule.default?.memories ||
    MemoriesContentModule.default;
  return Array.isArray(raw) && raw.length > 0 ? raw : DEFAULT_MEMORIES;
}

function resolveLetters() {
  const raw =
    LettersContentModule.lettersList ||
    LettersContentModule.letters ||
    LettersContentModule.default?.letters ||
    LettersContentModule.default;
  return Array.isArray(raw) && raw.length > 0 ? raw : DEFAULT_LETTERS;
}

function resolveBirthday() {
  const raw =
    BirthdayContentModule.birthdayConfig ||
    BirthdayContentModule.birthday ||
    BirthdayContentModule.default;
  return raw && typeof raw === "object"
    ? { ...DEFAULT_BIRTHDAY, ...raw }
    : DEFAULT_BIRTHDAY;
}

const TABS = [
  { id: "story", label: "Our Story", icon: BookHeart },
  { id: "memories", label: "Our Memories", icon: Camera },
  { id: "letters", label: "Words From My Heart", icon: Feather },
  { id: "birthday", label: "Birthday Wonderland", icon: Cake },
  { id: "messages", label: "Messages For Fayroz", icon: MessageCircleHeart },
];

export default function FayrozPrivateExperience() {
  const [activeTab, setActiveTab] = useState("story");
  const [signingOut, setSigningOut] = useState(false);

  const chapters = resolveChapters();
  const memories = resolveMemories();
  const letters = resolveLetters();
  const birthdayConfig = resolveBirthday();

  async function handleSignOut() {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await signOutFayroz();
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
      <header className="mb-8 flex flex-col items-center justify-between gap-4 rounded-3xl border border-[#D9BD91]/50 bg-white/90 px-6 py-5 shadow-sm sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-[11px] font-medium tracking-[0.22em] text-[#D99AAA] uppercase">
            FAYROZ • PRIVATE SANCTUARY
          </p>
          <h1 className="mt-1 font-serif text-2xl font-medium text-[#59434B] sm:text-3xl">
            Welcome, Fayroz
          </h1>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D9BD91]/60 bg-[#FFF9F5] px-4 py-2 text-xs font-medium text-[#59434B] transition-colors duration-150 hover:border-[#D99AAA] hover:bg-[#F5DCE3]/35"
          >
            <Home className="h-3.5 w-3.5 text-[#D99AAA]" />
            <span>Home</span>
          </Link>

          <button
            type="button"
            onClick={handleSignOut}
            disabled={signingOut}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D9BD91]/60 bg-white px-4 py-2 text-xs font-medium text-[#59434B] transition-colors duration-150 hover:bg-[#F5DCE3]/45 disabled:opacity-60"
          >
            <LogOut className="h-3.5 w-3.5 text-[#D99AAA]" />
            <span>{signingOut ? "Signing out..." : "Sign Out"}</span>
          </button>
        </div>
      </header>

      <nav
        aria-label="Private sections"
        className="mb-9 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium transition-colors duration-150 sm:text-sm ${
                isActive
                  ? "bg-[#D99AAA] text-white shadow-xs"
                  : "border border-[#D9BD91]/55 bg-white/85 text-[#59434B] hover:border-[#D99AAA] hover:bg-[#F5DCE3]/35"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      <main>
        {activeTab === "story" ? <OurStoryView chapters={chapters} /> : null}
        {activeTab === "memories" ? <OurMemoriesView memories={memories} /> : null}
        {activeTab === "letters" ? <WordsFromHeartView letters={letters} /> : null}
        {activeTab === "birthday" ? (
          <BirthdayWonderlandSection content={birthdayConfig} />
        ) : null}
        {activeTab === "messages" ? <MessagesForFayrozSection /> : null}
      </main>
    </div>
  );
}