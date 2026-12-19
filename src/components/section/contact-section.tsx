"use client";

import { useState } from "react";
import Link from "next/link";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";

export default function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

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
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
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

  return (
    <div className="border rounded-xl p-6 sm:p-10 relative">
      <div className="absolute -top-4 border bg-primary z-10 rounded-xl px-4 py-1 left-1/2 -translate-x-1/2">
        <span className="text-background text-sm font-medium">Contact</span>
      </div>
      <div className="pointer-events-none absolute inset-0 top-0 left-0 right-0 h-1/2 rounded-xl overflow-hidden" aria-hidden="true">
        <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="relative flex flex-col items-center gap-4 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
          Get in Touch
        </h2>
        <p className="mx-auto max-w-lg text-muted-foreground text-balance">
          Want to chat? Message me{" "}
          <Link
            href={DATA.contact.social.Telegram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 dark:text-blue-400 underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
          >
            on Telegram
          </Link>{" "}
          or email me at{" "}
          <Link
            href={`mailto:${DATA.contact.email}`}
            className="text-blue-700 dark:text-blue-400 underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
          >
            {DATA.contact.email}
          </Link>{" "}
          — I&apos;ll reply when I can. I don&apos;t respond to sales or
          solicitation messages.
        </p>
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-lg flex flex-col gap-3 text-left pt-2"
        >
          <input
            type="text"
            name="_honey"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="flex flex-col gap-1 text-sm font-medium">
              Your name
              <input
                required
                name="name"
                autoComplete="name"
                className="border bg-background border-border rounded-xl h-11 px-3 text-base sm:text-sm font-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                placeholder="Your name"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm font-medium">
              Your email
              <input
                required
                type="email"
                name="email"
                autoComplete="email"
                className="border bg-background border-border rounded-xl h-11 px-3 text-base sm:text-sm font-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                placeholder="you@example.com"
              />
            </label>
          </div>
          <label className="flex flex-col gap-1 text-sm font-medium">
            Subject
            <select
              name="subject"
              className="border bg-background border-border rounded-xl h-11 px-3 text-base sm:text-sm font-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              defaultValue="Website project"
            >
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
              className="border bg-background border-border rounded-xl px-3 py-2 text-base sm:text-sm font-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
            <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400" role="status">
              Message sent. I will reply to your email.
            </p>
          )}
          {status === "error" && (
            <p className="text-sm font-medium text-red-600 dark:text-red-400" role="status">
              Could not send. Please email me directly at{" "}
              <Link
                href="mailto:healthbeautylinexyz@gmail.com"
                className="underline underline-offset-4"
              >
                healthbeautylinexyz@gmail.com
              </Link>
              .
            </p>
          )}
        </form>

      </div>
    </div>
  );
}

