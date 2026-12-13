"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Send, CheckCircle2, AlertCircle, ArrowLeft, Sparkles } from "lucide-react";
import {
  submitBirthdayMessage,
  validatePublicMessageInput,
  MAX_SENDER_NAME_LENGTH,
  MAX_MESSAGE_LENGTH,
} from "@/lib/firebase-messages";

const EFFECTIVE_MAX_MESSAGE_LENGTH = Math.max(MAX_MESSAGE_LENGTH || 3000, 3000);

export default function MessageForm() {
  const router = useRouter();
  const [senderName, setSenderName] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedName, setSubmittedName] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg("");

    const check = validatePublicMessageInput({ senderName, message });
    if (!check.valid) {
      setErrorMsg(check.error);
      return;
    }

    setSubmitting(true);
    try {
      const saved = await submitBirthdayMessage({ senderName, message });
      setSubmittedName(saved.senderName);
      setSenderName("");
      setMessage("");
    } catch (err) {
      setErrorMsg(
        err?.message ||
          "Could not send your message right now. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedName) {
    return (
      <div className="mx-auto w-full max-w-xl rounded-3xl border border-[#D9BD91]/50 bg-white/95 p-7 text-center shadow-sm sm:p-10">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F5DCE3]/70 text-[#D99AAA]">
          <CheckCircle2 className="h-7 w-7" />
        </div>

        <h2 className="font-serif text-2xl font-semibold text-[#59434B] sm:text-3xl">
          Sent With Warmth
        </h2>

        <p className="mt-3 text-base leading-relaxed text-[#59434B]/85">
          Your words have been saved for Fayroz. Thank you for making her day
          more special.
        </p>

        <p className="mt-2 text-xs text-[#59434B]/60">
          From: <span className="font-medium text-[#59434B]">{submittedName}</span> •
          Stored privately for Fayroz only.
        </p>

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => setSubmittedName("")}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#D99AAA] px-6 py-3 text-sm font-medium text-white shadow-xs transition-colors duration-150 hover:bg-[#c88496] sm:w-auto"
          >
            <Sparkles className="h-4 w-4" />
            <span>Send Another Note</span>
          </button>

          <button
            type="button"
            onClick={() => router.push("/")}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D9BD91]/70 bg-white px-6 py-3 text-sm font-medium text-[#59434B] transition-colors duration-150 hover:bg-[#FFF9F5] sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto w-full max-w-xl rounded-3xl border border-[#D9BD91]/50 bg-white/95 p-6 shadow-sm sm:p-9"
    >
      <div className="space-y-5">
        <div>
          <label
            htmlFor="senderName"
            className="mb-1.5 flex items-center justify-between text-sm font-medium text-[#59434B]"
          >
            <span>Your Name</span>
            <span className="text-xs font-normal text-[#59434B]/55">
              {senderName.length}/{MAX_SENDER_NAME_LENGTH}
            </span>
          </label>
          <input
            id="senderName"
            name="senderName"
            type="text"
            required
            suppressHydrationWarning
            maxLength={MAX_SENDER_NAME_LENGTH}
            value={senderName}
            onChange={(e) => {
              setSenderName(e.target.value);
              if (errorMsg) setErrorMsg("");
            }}
            placeholder="Write your name..."
            className="w-full rounded-2xl border border-[#D9BD91]/60 bg-[#FFF9F5]/80 px-4 py-3 text-sm text-[#59434B] placeholder:text-[#59434B]/45 focus:border-[#D99AAA] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="birthdayMessage"
            className="mb-1.5 flex items-center justify-between text-sm font-medium text-[#59434B]"
          >
            <span>Your Birthday Message</span>
            <span className="text-xs font-normal text-[#59434B]/55">
              {message.length}/{EFFECTIVE_MAX_MESSAGE_LENGTH}
            </span>
          </label>
          <textarea
            id="birthdayMessage"
            name="birthdayMessage"
            rows={5}
            required
            suppressHydrationWarning
            maxLength={EFFECTIVE_MAX_MESSAGE_LENGTH}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (errorMsg) setErrorMsg("");
            }}
            placeholder="Write a warm birthday wish for Fayroz..."
            className="w-full resize-y rounded-2xl border border-[#D9BD91]/60 bg-[#FFF9F5]/80 px-4 py-3 text-sm leading-relaxed text-[#59434B] placeholder:text-[#59434B]/45 focus:border-[#D99AAA] focus:bg-white focus:outline-none"
          />
        </div>

        {errorMsg ? (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-2xl border border-[#D99AAA]/60 bg-[#F5DCE3]/45 px-4 py-3 text-sm text-[#59434B]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D99AAA]" />
            <span>{errorMsg}</span>
          </div>
        ) : null}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#D99AAA] px-6 py-3.5 text-sm font-medium text-white shadow-xs transition-colors duration-150 hover:bg-[#c88496] disabled:cursor-not-allowed disabled:opacity-65"
        >
          <Send className="h-4 w-4" />
          <span>{submitting ? "Sending Your Love..." : "Send Your Love"}</span>
        </button>

        <p className="text-center text-xs leading-relaxed text-[#59434B]/60">
          No account needed. Messages are private and visible only to Fayroz.
        </p>
      </div>
    </form>
  );
}