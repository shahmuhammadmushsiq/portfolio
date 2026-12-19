"use client";

import { useEffect, useRef, useState } from "react";
import { DATA } from "@/data/resume";

/**
 * Hanging envelope contact widget.
 * On page load an envelope drops from the top of the screen on a rope,
 * swings gently like a hanging bag, and reads "Contact Me".
 * Clicking it opens the flap and pops up the contact form with
 * Telegram, WhatsApp and Email buttons below it.
 */
export default function HangingEnvelope() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([type="hidden"]), select, textarea'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("_honey")) return;
    setStatus("sending");
    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/healthbeautylinexyz@gmail.com",
        {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: data.get("name"),
            email: data.get("email"),
            subject: data.get("subject"),
            message: data.get("message"),
            _subject: `Portfolio contact: ${data.get("subject") || "New message"}`,
            _replyto: data.get("email"),
            _template: "table",
            _captcha: "false",
          }),
        }
      );
      if (!response.ok) throw new Error("send failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const inputClass =
    "border bg-white dark:bg-neutral-900 border-border rounded-xl h-11 px-3 text-base sm:text-sm font-normal w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <>
      <style>{`
        @keyframes he-drop {
          0% { transform: translateY(-130%); }
          55% { transform: translateY(10px); }
          75% { transform: translateY(-6px); }
          100% { transform: translateY(0); }
        }
        @keyframes he-swing {
          0%, 100% { transform: rotate(3.5deg); }
          50% { transform: rotate(-3.5deg); }
        }
        @keyframes he-pop {
          0% { opacity: 0; transform: translateY(26px) scale(.92); }
          60% { opacity: 1; transform: translateY(-4px) scale(1.015); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes he-flap {
          0% { transform: rotateX(0deg); }
          100% { transform: rotateX(180deg); }
        }
        @keyframes he-fade { from { opacity: 0; } to { opacity: 1; } }
        .he-drop { animation: he-drop 1.1s cubic-bezier(.22,1.4,.36,1) .45s both; }
        .he-swing { transform-origin: 50% 0; animation: he-swing 3.6s ease-in-out 1.7s infinite; }
        .he-swing:hover { animation-play-state: paused; }
        .he-pop { animation: he-pop .45s cubic-bezier(.22,1.4,.36,1) both; }
        .he-fade { animation: he-fade .25s ease both; }
        .he-flap-open { transform-origin: 50% 0; animation: he-flap .5s ease both; }
        @media (prefers-reduced-motion: reduce) {
          .he-drop, .he-swing, .he-pop, .he-fade, .he-flap-open { animation: none !important; }
        }
      `}</style>

      {/* Hanging envelope, fixed to top of screen */}
      <div className="he-drop fixed top-0 right-3 sm:right-6 z-40 flex flex-col items-center">
        <div className={`flex flex-col items-center transition-all duration-500 ${scrolled && !open ? "-translate-y-12 scale-90 opacity-85 hover:translate-y-0 hover:scale-100 hover:opacity-100" : ""}`}>
        <div className="he-swing flex flex-col items-center">
          {/* rope */}
          <div
            aria-hidden="true"
            className="w-[3px] h-12 sm:h-16 rounded-full"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, hsl(var(--foreground)/.55) 0 4px, hsl(var(--foreground)/.25) 4px 8px)",
            }}
          />
          {/* knot */}
          <div aria-hidden="true" className="-mt-1 size-2.5 rounded-full bg-foreground/70" />
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Contact me, open contact form"
            aria-haspopup="dialog"
            className="group relative -mt-0.5 w-28 sm:w-32 rounded-b-xl rounded-t-md border border-border bg-white text-neutral-950 dark:bg-neutral-950 dark:text-white shadow-xl shadow-black/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-transform hover:scale-[1.04] active:scale-95"
          >
            {/* envelope flap */}
            <span
              aria-hidden="true"
              className="block h-9 sm:h-10 w-full bg-foreground/[0.07] border-b border-border"
              style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
            />
            {/* seal */}
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-6 sm:top-7 -translate-x-1/2 size-6 rounded-full bg-foreground text-background grid place-items-center text-[11px] font-bold shadow"
            >
              M
            </span>
            <span className="block px-2 pt-4 pb-2.5 text-center">
              <span className="block text-sm font-bold tracking-tight">Contact Me</span>
              <span className="block text-xs font-medium text-foreground/70">Tap to open</span>
            </span>
          </button>
        </div>
        </div>
      </div>

      {/* Opened envelope: contact form popup */}
      {open && (
        <div
          className="he-fade fixed inset-0 z-50 grid place-items-center bg-black/55 backdrop-blur-[2px] p-4 overflow-y-auto"
          onClick={() => setOpen(false)}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Contact form"
            className="he-pop relative w-full max-w-md rounded-2xl border border-border bg-white text-neutral-950 dark:bg-neutral-950 dark:text-white shadow-2xl my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* opened flap */}
            <div aria-hidden="true" className="relative h-12 overflow-visible">
              <div
                className="he-flap-open absolute inset-x-0 top-0 h-12 bg-foreground/[0.08] border-b border-border rounded-t-2xl"
                style={{ clipPath: "polygon(0 100%, 100% 100%, 50% 0)" }}
              />
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close contact form"
              className="absolute right-3 top-3 size-10 rounded-full border border-border bg-white text-neutral-950 dark:bg-neutral-950 dark:text-white text-sm leading-none hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              ✕
            </button>

            <div className="px-5 pb-5 sm:px-6 sm:pb-6 -mt-2">
              <h2 className="text-2xl font-bold tracking-tighter text-center">Contact Me</h2>
              <p className="text-sm text-muted-foreground text-center mt-1">
                Send a message, I will reply to your email.
              </p>

              <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3 text-left">
                <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="flex flex-col gap-1 text-sm font-medium">
                    Your name
                    <input required name="name" autoComplete="name" className={inputClass} placeholder="Your name" />
                  </label>
                  <label className="flex flex-col gap-1 text-sm font-medium">
                    Your email
                    <input required type="email" name="email" autoComplete="email" className={inputClass} placeholder="you@example.com" />
                  </label>
                </div>
                <label className="flex flex-col gap-1 text-sm font-medium">
                  Subject
                  <select name="subject" className={inputClass} defaultValue="Website project">
                    <option>Website project</option>
                    <option>Landing page</option>
                    <option>Video / motion graphics</option>
                    <option>AI automation</option>
                    <option>Job opportunity</option>
                    <option>Other</option>
                  </select>
                </label>
                <label className="flex flex-col gap-1 text-sm font-medium">
                  Message
                  <textarea
                    required
                    name="message"
                    rows={4}
                    className="border bg-white dark:bg-neutral-900 border-border rounded-xl px-3 py-2 text-base sm:text-sm font-normal w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    placeholder="Tell me about your project..."
                  />
                </label>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="border bg-foreground text-background border-border rounded-xl h-11 px-4 text-sm font-medium hover:opacity-90 transition active:scale-[0.99] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  {status === "sending" ? "Sending..." : "Send Message"}
                </button>
                {status === "sent" && (
                  <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400 text-center" role="status">
                    Message sent. I will reply to your email.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-sm font-medium text-red-600 dark:text-red-400 text-center" role="status">
                    Could not send. Please email me directly at{" "}
                    <a href="mailto:healthbeautylinexyz@gmail.com" className="underline underline-offset-4">
                      healthbeautylinexyz@gmail.com
                    </a>
                    .
                  </p>
                )}
              </form>

              <div className="mt-4 flex items-center gap-3" aria-hidden="true">
                <span className="h-px flex-1 bg-border" />
                <span className="text-xs text-muted-foreground">or message me directly</span>
                <span className="h-px flex-1 bg-border" />
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2">
                <a
                  href={DATA.contact.social.Telegram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-border h-11 grid place-items-center text-sm font-medium hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Telegram
                </a>
                <a
                  href="https://wa.me/8801342949290"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-border h-11 grid place-items-center text-sm font-medium hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  WhatsApp
                </a>
                <a
                  href={`mailto:${DATA.contact.email}`}
                  className="rounded-xl border border-border h-11 grid place-items-center text-sm font-medium hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Email
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
