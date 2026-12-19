import Link from "next/link";
import { ContributionGrid } from "@/components/magicui/contribution-grid";
import { DATA } from "@/data/resume";
import { ContactFormFields } from "@/components/hanging-envelope";

export default function ContactSection() {
  return (
    <div className="tessel-card rounded-[1.75rem] px-10 pb-10 pt-14 relative">
      <div className="absolute -top-4 border border-white/40 bg-primary z-10 rounded-full px-4 py-1 left-1/2 -translate-x-1/2 shadow-lg shadow-primary/25">
        <span className="text-background text-sm font-medium">Contact</span>
      </div>
      {/* Animated GitHub-contribution-style dot grid, both modes;
          feathered fade keeps the copy below clearly readable. */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-1/2 overflow-hidden rounded-[1.75rem]"
      >
        <ContributionGrid
          className="h-full w-full"
          cellSize={5}
          gap={4}
          maxOpacity={0.7}
          seed={7}
          variant="rain"
          fadeStart={0.3}
          fadeEnd={0.92}
        />
      </div>
      <div className="relative flex flex-col items-center gap-4 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
          Get in Touch
        </h2>
        <p className="mx-auto max-w-lg text-muted-foreground text-balance">
          Want to chat? Email me at{" "}
          <Link
            href={`mailto:${DATA.contact.email}`}
            className="text-primary underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm inline-flex min-h-11 items-center px-1 -my-3 align-middle"
          >
            {DATA.contact.email}
          </Link>{" "}
          — I&apos;ll reply when I can.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm font-medium">
          <a href="https://healthbeautyline.xyz" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-primary">Health Beauty Line</a>
          <a href="https://npcautomators.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-primary">NPC Automators</a>
          <a href={DATA.contact.social.GitHub.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-primary">GitHub</a>
          <a href={DATA.contact.social.LinkedIn.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-primary">LinkedIn</a>
          <a href={DATA.contact.social.Instagram.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-primary">Instagram</a>
        </div>
        <div className="w-full max-w-md text-left">
          <p className="text-center text-sm font-semibold">Or send a message here</p>
          <p className="mt-1 text-center text-sm text-muted-foreground">
            Tell me about your project and it will land straight in my inbox. I reply to the email address you give.
          </p>
          <ContactFormFields idPrefix="contact" />
        </div>
      </div>
    </div>
  );
}

