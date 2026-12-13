"use client";

import { useEffect, useState } from "react";
import { MessageCircleHeart, Trash2, RefreshCw, AlertCircle } from "lucide-react";
import { fetchBirthdayMessages, deleteBirthdayMessage } from "@/lib/firebase-messages";

export default function MessagesForFayrozSection() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [deletingId, setDeletingId] = useState("");

  async function loadMessages() {
    setLoading(true);
    setErrorMsg("");
    try {
      const list = await fetchBirthdayMessages();
      setMessages(list);
    } catch (err) {
      setErrorMsg(
        err?.message || "Could not load birthday messages right now."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMessages();
  }, []);

  async function handleDelete(id) {
    if (!id || deletingId) return;
    setDeletingId(id);
    setErrorMsg("");
    try {
      await deleteBirthdayMessage(id);
      setMessages((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setErrorMsg(
        err?.message || "Could not delete this message."
      );
    } finally {
      setDeletingId("");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-xs font-medium tracking-[0.22em] text-[#D99AAA] uppercase">
            PRIVATE GUESTBOOK
          </p>
          <h2 className="mt-1 font-serif text-3xl font-medium text-[#59434B]">
            Messages For Fayroz ({messages.length})
          </h2>
        </div>

        <button
          type="button"
          onClick={loadMessages}
          disabled={loading}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D9BD91]/65 bg-white px-4 py-2 text-xs font-medium text-[#59434B] transition-colors duration-150 hover:bg-[#FFF9F5] disabled:opacity-60"
        >
          <RefreshCw className={`h-3.5 w-3.5 text-[#D99AAA] ${loading ? "animate-spin" : ""}`} />
          <span>Refresh</span>
        </button>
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

      {loading ? (
        <div className="rounded-3xl border border-[#D9BD91]/50 bg-white/90 p-10 text-center text-sm text-[#59434B]/75">
          Loading messages for Fayroz...
        </div>
      ) : messages.length === 0 ? (
        <div className="rounded-3xl border border-[#D9BD91]/50 bg-white/90 p-10 text-center">
          <MessageCircleHeart className="mx-auto mb-3 h-7 w-7 text-[#D99AAA]" />
          <p className="font-serif text-xl text-[#59434B]">No messages yet</p>
          <p className="mt-1.5 text-xs text-[#59434B]/70 sm:text-sm">
            When friends leave birthday notes on the public page, they will appear right here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className="flex flex-col justify-between rounded-3xl border border-[#D9BD91]/50 bg-white/95 p-6 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-lg font-semibold text-[#59434B]">
                    {msg.senderName}
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleDelete(msg.id)}
                    disabled={deletingId === msg.id}
                    aria-label={`Delete message from ${msg.senderName}`}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-xs text-[#59434B]/65 transition-colors duration-150 hover:bg-[#F5DCE3]/50 hover:text-[#59434B] disabled:opacity-50"
                  >
                    <Trash2 className="h-3.5 w-3.5 text-[#D99AAA]" />
                    <span>{deletingId === msg.id ? "Deleting..." : "Delete"}</span>
                  </button>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#59434B]/85">
                  {msg.message}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}