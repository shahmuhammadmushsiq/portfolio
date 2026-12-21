import type { Metadata } from "next";
import ProjectsSection from "@/components/section/projects-section";
import HangingEnvelope from "@/components/hanging-envelope";
import { DATA } from "@/data/resume";
import { ArrowLeft, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected projects by Muhammad Mushfiq: Health Beauty Line and Voice Hisab Khata, real products built and run by him.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <main className="min-h-dvh flex flex-col gap-10 relative">
      <HangingEnvelope />
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <a
          href="/"
          className="pressable inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-background/60 px-4 font-medium text-foreground transition hover:border-primary/50 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Back to home
        </a>
        <span className="ml-3" aria-current="page">
          Home / Projects
        </span>
      </nav>
      <ProjectsSection />
      <section aria-label="Start a project" className="cv-auto-sm">
        <div className="border bg-background border-border rounded-xl p-5 flex flex-col items-start gap-3">
          <h2 className="text-xl font-semibold">Want something like this?</h2>
          <p className="text-sm text-muted-foreground">
            Tell me about your project and I will reply with a clear scope and
            a fixed price to approve before any work begins.
          </p>
          <a
            href={`mailto:${DATA.contact.email}?subject=Project%20enquiry`}
            className="pressable-primary inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Mail className="size-4" aria-hidden />
            Email me about your project
          </a>
        </div>
      </section>
    </main>
  );
}
