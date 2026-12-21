"use client";

import { useEffect, useRef, useState } from "react";
import { DATA } from "@/data/resume";

/**
 * Hanging envelope contact widget (kept from Muhammad Mushfiq's
 * previous portfolio). An envelope hangs from the top of the screen
 * on a rope and reads "Contact Me". Clicking it opens the contact
 * form; visitor messages are delivered to his email through
 * FormSubmit. The full markup is server-rendered with data-*
 * hooks so the static runtime (src/static/app.ts) can drive it
 * after React hydration is stripped in the static export.
 */
export const CONTACT_FORM_ENDPOINT =
  "https://formsubmit.co/ajax/healthbeautylinexyz@gmail.com";

export function ContactFormFields({ idPrefix }: { idPrefix: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const inputClass =
    "border bg-white dark:bg-neutral-900 border-border rounded-xl h-11 px-3 text-base sm:text-sm font-normal w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("_honey")) return;
    setStatus("sending");
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 15000);
      const response = await fetch(CONTACT_FORM_ENDPOINT, {
        signal: controller.signal,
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
      });
      clearTimeout(timer);
      const result = await response.json().catch(() => null);
      if (!response.ok || (result && result.success === false))
        throw new Error("send failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      data-contact-form
      data-endpoint={CONTACT_FORM_ENDPOINT}
      action="https://formsubmit.co/healthbeautylinexyz@gmail.com"
      method="POST"
      className="mt-4 flex flex-col gap-3 text-left"
    >
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <input type="hidden" name="_subject" value="Portfolio contact: New message" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm font-medium" htmlFor={`${idPrefix}-name`}>
          Your name
          <input id={`${idPrefix}-name`} required name="name" autoComplete="name" className={inputClass} placeholder="Your name" />
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium" htmlFor={`${idPrefix}-email`}>
          Your email
          <input id={`${idPrefix}-email`} required type="email" name="email" autoComplete="email" className={inputClass} placeholder="you@example.com" />
        </label>
      </div>
      <label className="flex flex-col gap-1 text-sm font-medium" htmlFor={`${idPrefix}-subject`}>
        Subject / project type
        <select id={`${idPrefix}-subject`} name="subject" className={inputClass} defaultValue="Business website">
          <option>Business website</option>
          <option>Landing page</option>
          <option>Motion graphics &amp; video</option>
          <option>AI automation</option>
          <option>Content &amp; SEO publishing</option>
          <option>Job opportunity</option>
          <option>Other</option>
        </select>
      </label>
      <label className="flex flex-col gap-1 text-sm font-medium" htmlFor={`${idPrefix}-message`}>
        Message
        <textarea
          id={`${idPrefix}-message`}
          required
          name="message"
          rows={4}
          className="border bg-white dark:bg-neutral-900 border-border rounded-xl px-3 py-2 text-base sm:text-sm font-normal w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          placeholder="Tell me about your project..."
        />
      </label>
      <button
        type="submit"
        data-contact-submit
        disabled={status === "sending"}
        className="pressable-primary border bg-primary text-primary-foreground border-border rounded-xl h-11 px-4 text-sm font-medium hover:opacity-90 transition active:scale-[0.99] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
      <p data-contact-status role="status" aria-live="polite" className="text-sm font-medium text-center empty:hidden">
        {status === "sent" && (
          <span className="text-emerald-600 dark:text-emerald-400">
            Message sent. I will reply to your email.
          </span>
        )}
        {status === "error" && (
          <span className="text-red-600 dark:text-red-400">
            Could not send. Please email me directly at{" "}
            <a href="mailto:healthbeautylinexyz@gmail.com" className="underline underline-offset-4">
              healthbeautylinexyz@gmail.com
            </a>
            .
          </span>
        )}
      </p>
      <p className="text-xs text-muted-foreground text-center">
        Prefer your own email app? Write directly to{" "}
        <a href="mailto:healthbeautylinexyz@gmail.com" className="underline underline-offset-4">
          healthbeautylinexyz@gmail.com
        </a>
        .
      </p>
    </form>
  );
}

export default function HangingEnvelope() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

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
        <div className="he-swing flex flex-col items-center">
          <div
            aria-hidden="true"
            className="w-[3px] h-12 sm:h-16 rounded-full"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, hsl(var(--foreground)/.55) 0 4px, hsl(var(--foreground)/.25) 4px 8px)",
            }}
          />
          <div aria-hidden="true" className="-mt-1 size-2.5 rounded-full bg-foreground/70" />
          <button
            type="button"
            data-envelope-open
            onClick={() => setOpen(true)}
            aria-label="Contact me, open contact form"
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls="envelope-dialog"
            className="pressable group relative -mt-0.5 w-28 sm:w-32 rounded-b-xl rounded-t-md border border-border bg-white text-neutral-950 dark:bg-neutral-950 dark:text-white shadow-xl shadow-black/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-transform hover:scale-[1.04] active:scale-95"
          >
            <span
              aria-hidden="true"
              className="block h-9 sm:h-10 w-full bg-foreground/[0.07] border-b border-border"
              style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
            />
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-6 sm:top-7 -translate-x-1/2 size-6 rounded-full bg-primary text-primary-foreground grid place-items-center text-[11px] font-bold shadow"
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

      {/* Opened envelope: contact form popup (always in the DOM so
          the static runtime can open it without React) */}
      <div
        id="envelope-dialog"
        data-envelope-dialog
        hidden={!open}
        className={`${open ? "grid" : "hidden"} he-fade fixed inset-0 z-50 place-items-center bg-black/55 backdrop-blur-[2px] p-4 overflow-y-auto`}
        onClick={() => setOpen(false)}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Contact form"
          className="he-pop relative w-full max-w-md rounded-2xl border border-border bg-white text-neutral-950 dark:bg-neutral-950 dark:text-white shadow-2xl my-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div aria-hidden="true" className="relative h-12 overflow-visible">
            <div
              className="he-flap-open absolute inset-x-0 top-0 h-12 bg-foreground/[0.08] border-b border-border rounded-t-2xl"
              style={{ clipPath: "polygon(0 100%, 100% 100%, 50% 0)" }}
            />
          </div>
          <button
            ref={closeRef}
            type="button"
            data-envelope-close
            onClick={() => setOpen(false)}
            aria-label="Close contact form"
            className="pressable absolute right-3 top-3 size-10 rounded-full border border-border bg-white text-neutral-950 dark:bg-neutral-950 dark:text-white text-sm leading-none hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            ✕
          </button>

          <div className="px-5 pb-5 sm:px-6 sm:pb-6 -mt-2">
            <h2 className="text-2xl font-bold tracking-tighter text-center">Contact Me</h2>
            <p className="text-sm text-muted-foreground text-center mt-1">
              Send a message, it will land straight in my inbox. I will reply to your email.
            </p>

            <ContactFormFields idPrefix="envelope" />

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
                className="pressable rounded-xl border border-border h-11 grid place-items-center text-sm font-medium hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Telegram
              </a>
              <a
                href={DATA.contact.social.LinkedIn.url}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable rounded-xl border border-border h-11 grid place-items-center text-sm font-medium hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${DATA.contact.email}`}
                className="pressable rounded-xl border border-border h-11 grid place-items-center text-sm font-medium hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
