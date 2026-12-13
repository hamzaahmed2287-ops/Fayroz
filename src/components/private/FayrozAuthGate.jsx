"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Lock, Mail, KeyRound, AlertCircle, ArrowLeft } from "lucide-react";
import { subscribeToAuthState, signInFayroz } from "@/lib/firebase-auth";
import { isFirebaseConfigured } from "@/lib/firebase";

export default function FayrozAuthGate({ children }) {
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const unsubscribe = subscribeToAuthState((authUser) => {
      setUser(authUser);
      setCheckingAuth(false);
    });
    return () => unsubscribe();
  }, []);

  async function handleLogin(e) {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg("");
    setSubmitting(true);

    try {
      await signInFayroz(email, password);
      setPassword("");
    } catch (err) {
      setErrorMsg(
        err?.message || "Invalid credentials. Only Fayroz's private account can enter."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (checkingAuth) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-5 text-center">
        <div className="rounded-3xl border border-[#D9BD91]/50 bg-white/90 px-8 py-10 shadow-sm">
          <div className="mx-auto mb-3 h-7 w-7 animate-spin rounded-full border-2 border-[#F5DCE3] border-t-[#D99AAA]" />
          <p className="text-sm text-[#59434B]/80">Checking private access...</p>
        </div>
      </div>
    );
  }

  if (user) {
    return <>{children}</>;
  }

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-md flex-col justify-center px-5 py-12">
      <div className="mb-6 flex justify-center sm:justify-start">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-[#D9BD91]/55 bg-white/80 px-4 py-2 text-xs font-medium text-[#59434B] transition-colors duration-150 hover:border-[#D99AAA] hover:bg-[#F5DCE3]/35"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#D99AAA]" />
          <span>Back to Home</span>
        </Link>
      </div>

      <div className="rounded-3xl border border-[#D9BD91]/55 bg-white/95 p-7 shadow-sm sm:p-9">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#F5DCE3]/70 text-[#D99AAA]">
          <Lock className="h-5 w-5" />
        </div>

        <div className="text-center">
          <p className="text-[11px] font-medium tracking-[0.22em] text-[#D99AAA] uppercase">
            PRIVATE KISMET • FAYROZ ONLY
          </p>
          <h1 className="mt-2 font-serif text-3xl font-medium text-[#59434B]">
            Our Story &amp; Memories
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-[#59434B]/75 sm:text-sm">
            Sign in with Fayroz’s private account to unlock memories, letters,
            birthday countdown, and messages.
          </p>
        </div>

        {!isFirebaseConfigured ? (
          <div className="mt-5 rounded-2xl border border-[#D9BD91]/60 bg-[#FFF9F5] p-3.5 text-xs leading-relaxed text-[#59434B]/80">
            Firebase environment variables are not configured yet in{" "}
            <code className="font-mono">.env.local</code>. Once added, Fayroz can
            sign in securely here.
          </div>
        ) : null}

        <form onSubmit={handleLogin} noValidate className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="fayrozEmail"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#59434B]"
            >
              <Mail className="h-3.5 w-3.5 text-[#D99AAA]" />
              <span>Private Email</span>
            </label>
            <input
              id="fayrozEmail"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errorMsg) setErrorMsg("");
              }}
              placeholder="fayroz@example.com"
              className="w-full rounded-2xl border border-[#D9BD91]/60 bg-[#FFF9F5]/80 px-4 py-3 text-sm text-[#59434B] placeholder:text-[#59434B]/40 focus:border-[#D99AAA] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="fayrozPassword"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#59434B]"
            >
              <KeyRound className="h-3.5 w-3.5 text-[#D99AAA]" />
              <span>Password</span>
            </label>
            <input
              id="fayrozPassword"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errorMsg) setErrorMsg("");
              }}
              placeholder="Enter private password..."
              className="w-full rounded-2xl border border-[#D9BD91]/60 bg-[#FFF9F5]/80 px-4 py-3 text-sm text-[#59434B] placeholder:text-[#59434B]/40 focus:border-[#D99AAA] focus:bg-white focus:outline-none"
            />
          </div>

          {errorMsg ? (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-2xl border border-[#D99AAA]/60 bg-[#F5DCE3]/45 px-3.5 py-2.5 text-xs text-[#59434B]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D99AAA]" />
              <span>{errorMsg}</span>
            </div>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-[#D99AAA] px-6 py-3 text-sm font-medium text-white shadow-xs transition-colors duration-150 hover:bg-[#c88496] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>{submitting ? "Unlocking..." : "Enter Private Space"}</span>
          </button>
        </form>
      </div>
    </div>
  );
}