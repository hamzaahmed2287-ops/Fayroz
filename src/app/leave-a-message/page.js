import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import PageTransition from "@/components/layout/PageTransition";
import AmbientBackground from "@/components/animations/AmbientBackground";
import MessageForm from "@/components/guestbook/MessageForm";

export const metadata = {
  title: "A Little Message For Fayroz — FAYROZ",
  description: "Leave Fayroz a few birthday words she will remember.",
};

export default function LeaveAMessagePage() {
  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#FFF9F5] text-[#59434B]">
      <AmbientBackground />

      <PageTransition className="relative z-10 mx-auto flex min-h-screen max-w-4xl flex-col justify-center px-5 py-14 sm:px-8">
        <div className="mb-8 flex justify-center sm:justify-start">
          <Link
            href="/"
            prefetch
            className="inline-flex items-center gap-2 rounded-full border border-[#D9BD91]/55 bg-white/80 px-4 py-2 text-xs font-medium text-[#59434B] transition-colors duration-150 hover:border-[#D99AAA] hover:bg-[#F5DCE3]/35"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#D99AAA]" />
            <span>Back to FAYROZ</span>
          </Link>
        </div>

        <div className="mb-8 text-center">
          <h1 className="font-serif text-3xl font-medium text-[#59434B] sm:text-5xl">
            A Little Message For Fayroz
          </h1>
          <p className="mt-2.5 text-sm text-[#59434B]/80 sm:text-base">
            Leave her a few words she’ll remember.
          </p>
          <div className="mt-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#D9BD91]/70" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#D99AAA]" />
            <span className="h-px w-10 bg-[#D9BD91]/70" />
          </div>
        </div>

        <MessageForm />
      </PageTransition>
    </div>
  );
}