/* eslint-disable @next/next/no-img-element */
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DATA } from "@/data/resume";
import Markdown from "react-markdown";
import ContactSection from "@/components/section/contact-section";
import HangingEnvelope from "@/components/hanging-envelope";
import Analytics from "@/components/analytics";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col gap-14 relative pb-28 bg-background text-foreground selection:bg-foreground selection:text-background dark:selection:bg-zinc-100 dark:selection:text-zinc-900">
      <Analytics />
      <HangingEnvelope />
      <section id="hero" className="scroll-mt-24 pt-24 sm:pt-20 md:pt-16">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-2 gap-y-6 flex flex-col md:flex-row justify-between">
            <div className="gap-2 flex flex-col order-2 md:order-1">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-[28px] leading-tight font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
                yOffset={8}
                text={`Hi, I'm ${DATA.displayName}`}
              />
              <BlurFadeText
                className="text-muted-foreground max-w-[600px] md:text-lg lg:text-xl"
                delay={BLUR_FADE_DELAY}
                text={DATA.description}
              />
              <BlurFade delay={BLUR_FADE_DELAY * 2}>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="/resume"
                    download="muhammad-mushfiq-resume.pdf"
                    className="border bg-foreground text-background border-border rounded-xl h-11 px-5 flex items-center text-sm font-medium hover:opacity-90 transition active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    Download Resume
                  </a>
                  <span className="inline-flex items-center whitespace-nowrap text-sm text-muted-foreground">
                    Available for remote work
                  </span>
                </div>
              </BlurFade>
            </div>
            <BlurFade delay={BLUR_FADE_DELAY} className="order-1 md:order-2 shrink-0">
              <div className="relative w-fit">
                <Avatar className="size-24 md:size-32 border bg-muted rounded-full shadow-lg ring-4 ring-muted">
                  <AvatarImage alt={DATA.name} src={DATA.avatarUrl} className="object-cover" />
                  <AvatarFallback>{DATA.initials}</AvatarFallback>
                </Avatar>
                <span
                  className="absolute bottom-1 right-1 z-10 size-5 md:size-6 rounded-full bg-emerald-500 ring-4 ring-background"
                  role="img"
                  aria-label="Available for remote work"
                  title="Available for remote work"
                />
              </div>
            </BlurFade>
          </div>
        </div>
      </section>
      <section id="why-me" className="scroll-mt-24">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 2}>
            <h2 className="text-xl font-bold">Why Work With Me</h2>
          </BlurFade>
          <div className="grid gap-3">
            {DATA.whyMe.map((paragraph, id) => (
              <BlurFade
                key={paragraph.slice(0, 24)}
                delay={BLUR_FADE_DELAY * 3 + id * 0.05}
              >
                <div className="border bg-card dark:bg-zinc-900/80 border-border dark:border-zinc-800 ring-2 ring-border/20 dark:ring-zinc-800/60 shadow-sm dark:shadow-black/30 rounded-xl p-4 transition-shadow hover:shadow-md dark:hover:shadow-black/40">
                  <p className="text-sm text-muted-foreground">{paragraph}</p>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      <section id="about" className="scroll-mt-24">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <h2 className="text-xl font-bold">About</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <Markdown>
                {DATA.summary}
              </Markdown>
            </div>
          </BlurFade>
        </div>
      </section>
      <section id="work" className="scroll-mt-24">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 className="text-xl font-bold">Work Experience</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <WorkSection />
          </BlurFade>
        </div>
      </section>
      <section id="skills" className="scroll-mt-24">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <h2 className="text-xl font-bold">Skills</h2>
          </BlurFade>
          {(
            [
              ["What I do", "services"],
              ["Technologies", "technologies"],
            ] as const
          ).map(([label, group]) => (
            <div key={group} className="flex min-h-0 flex-col gap-y-3">
              <p className="text-sm font-medium text-muted-foreground">
                {label}
              </p>
              <div className="flex flex-wrap gap-2">
                {DATA.skills
                  .filter((skill) => skill.group === group)
                  .map((skill, id) => (
                    <BlurFade
                      key={skill.name}
                      delay={BLUR_FADE_DELAY * 10 + id * 0.05}
                    >
                      <div className="border bg-card dark:bg-zinc-900 border-border dark:border-zinc-800 ring-2 ring-border/20 dark:ring-zinc-800/60 rounded-xl h-8 w-fit px-4 flex items-center gap-2">
                        {skill.icon && (
                          <skill.icon className="size-4 rounded overflow-hidden object-contain" />
                        )}
                        <span className="text-foreground text-sm font-medium">
                          {skill.name}
                        </span>
                      </div>
                    </BlurFade>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section id="projects" className="scroll-mt-24">
        <BlurFade delay={BLUR_FADE_DELAY * 11}>
          <ProjectsSection />
        </BlurFade>
      </section>

      <section id="services" className="scroll-mt-24">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 11}><h2 className="text-xl font-bold">Services</h2></BlurFade>
          <div className="grid gap-3 sm:grid-cols-2">
            {DATA.pricing.map((item) => (
              <BlurFade key={item.service} delay={BLUR_FADE_DELAY * 12}>
                <div className="h-full flex flex-col border bg-card dark:bg-zinc-900/80 border-border dark:border-zinc-800 rounded-xl p-5 shadow-sm dark:shadow-black/30 transition hover:shadow-md hover:-translate-y-0.5">
                  <h3 className="font-semibold">{item.service}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                  <a href="#contact" className="mt-auto pt-4 inline-block text-sm font-medium underline underline-offset-4 hover:opacity-70">Start a project →</a>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      <section id="pricing" className="scroll-mt-24">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 12}>
            <h2 className="text-xl font-bold">Pricing</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 13}>
            <p className="text-muted-foreground">
              Fixed prices for websites and landing pages. Everything else is
              priced per project — get in touch.
            </p>
          </BlurFade>
          {DATA.pricing.map((item) => (
            <div key={item.service} className="flex min-h-0 flex-col gap-y-3">
              <BlurFade delay={BLUR_FADE_DELAY * 14}>
                <h3 className="font-semibold">{item.service}</h3>
              </BlurFade>
              {item.tiers.length > 0 ? (
                <div className="grid gap-3 sm:grid-cols-3">
                  {item.tiers.map((tier) => (
                    <BlurFade
                      key={tier.name}
                      delay={BLUR_FADE_DELAY * 15}
                    >
                      <div className="border bg-card dark:bg-zinc-900/80 border-border dark:border-zinc-800 ring-2 ring-border/20 dark:ring-zinc-800/60 shadow-sm dark:shadow-black/30 rounded-xl p-5 flex flex-col gap-2 h-full transition hover:shadow-md hover:-translate-y-0.5">
                        <span className="text-sm font-medium">
                          {tier.name}
                        </span>
                        <span className="text-2xl font-bold">
                          {tier.price}
                        </span>
                        <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                          {tier.features.map((feature) => (
                            <li key={feature}>{feature}</li>
                          ))}
                        </ul>
                          <a href="#contact" className="mt-auto pt-3 text-sm font-medium underline underline-offset-4 hover:opacity-70">Start a project →</a>
                      </div>
                    </BlurFade>
                  ))}
                </div>
              ) : (
                <BlurFade delay={BLUR_FADE_DELAY * 15}>
                  <p className="text-sm font-medium">{item.note}</p>
                </BlurFade>
              )}
            </div>
          ))}
        </div>
      </section>
      <section id="testimonials" className="scroll-mt-24">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 12}><h2 className="text-xl font-bold">Testimonials</h2></BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 13}>
            <div className="border bg-card dark:bg-zinc-900/80 border-border dark:border-zinc-800 rounded-xl p-5 shadow-sm dark:shadow-black/30">
              <p className="text-sm text-muted-foreground">Client testimonials will be published here as projects complete. No placeholder quotes: the work above is live and verifiable, including Health Beauty Line and NPC Automators projects.</p>
              <a href="#contact" className="mt-3 inline-block text-sm font-medium underline underline-offset-4">Be the first featured client</a>
            </div>
          </BlurFade>
        </div>
      </section>
      <section id="blog" className="scroll-mt-24">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 13}><h2 className="text-xl font-bold">Blog</h2></BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 14}>
            <a href="https://healthbeautyline.xyz/blog" target="_blank" rel="noopener noreferrer" className="block border bg-card dark:bg-zinc-900/80 border-border dark:border-zinc-800 rounded-xl p-5 shadow-sm dark:shadow-black/30 hover:bg-muted/60 dark:hover:bg-zinc-800/80 transition-colors">
              <h3 className="font-semibold">Health Beauty Line Blog</h3>
              <p className="mt-1 text-sm text-muted-foreground">Evidence-based skincare and wellness articles, written and published by me.</p>
              <span className="mt-3 inline-block text-sm font-medium underline underline-offset-4">Read the blog</span>
            </a>
          </BlurFade>
        </div>
      </section>
      <section id="faq" className="scroll-mt-24">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 16}>
            <h2 className="text-xl font-bold">Frequently Asked Questions</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 16}>
            <Accordion type="single" collapsible className="w-full">
              {[
                {
                  q: "What services do you offer?",
                  a: "Websites, landing pages, WordPress, SEO, motion graphics, video editing and AI automation. See the Skills and Pricing sections above for details.",
                },
                {
                  q: "Are you available for remote work?",
                  a: "Yes. I am based in Bangladesh and available for remote projects and remote roles worldwide.",
                },
                {
                  q: "How much does a website cost?",
                  a: "Website and landing page packages have fixed prices in the Pricing section. Everything else is quoted per project after we discuss the scope.",
                },
                {
                  q: "How do we start a project?",
                  a: "Send a message through the contact form below or email me with what you need. I will reply with the next steps and a fixed quote.",
                },
                {
                  q: "Can I see your resume?",
                  a: "Yes, use the Download Resume button at the top of this page.",
                },
              ].map((item, id) => (
                <AccordionItem key={item.q} value={`faq-${id}`}>
                  <AccordionTrigger className="py-4 text-left text-[15px] font-medium hover:no-underline">{item.q}</AccordionTrigger>
                  <AccordionContent className="pb-4 leading-relaxed text-muted-foreground">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </BlurFade>
        </div>
      </section>
      <section id="contact" className="scroll-mt-24">
        <BlurFade delay={BLUR_FADE_DELAY * 16}>
          <ContactSection />
        </BlurFade>
      </section>
      <footer className="flex flex-col items-center gap-2 text-center text-sm text-muted-foreground">
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-4 gap-y-1">
          <a href="#services" className="hover:text-foreground underline-offset-4 hover:underline">Services</a>
          <a href="#pricing" className="hover:text-foreground underline-offset-4 hover:underline">Pricing</a>
          <a href="#faq" className="hover:text-foreground underline-offset-4 hover:underline">FAQ</a>
          <a href="#contact" className="hover:text-foreground underline-offset-4 hover:underline">Contact</a>
          <a href="#hero" className="hover:text-foreground underline-offset-4 hover:underline">Back to top ↑</a>
        </nav>
        <p>© {new Date().getFullYear()} Muhammad Mushfiq · Bangladesh</p>
      </footer>
    </main>
  );
}
