/* eslint-disable @next/next/no-img-element */
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { DATA } from "@/data/resume";
import AskAiLazy from "@/components/section/ask-ai-lazy";
import ContactSection from "@/components/section/contact-section";
import WorkSection from "@/components/section/work-section";
import {
  AboutExpandable,
  ServicesAccordion,
} from "@/components/section/expandable-sections";
import { CoreStack } from "@/components/section/tech-stack";
import TechStackShell from "@/components/section/tech-stack-shell";
import Reveal from "@/components/reveal";
import StatRow from "@/components/stat-row";
import AvailableIsland from "@/components/available-island";
import { ArrowDown, ChevronDown, Copy, Download, Mail } from "lucide-react";
import HangingEnvelope from "@/components/hanging-envelope";
import FlyingPlane from "@/components/flying-plane";

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      <HangingEnvelope />
      <FlyingPlane />
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-2 gap-y-6 flex flex-col md:flex-row justify-between">
            <div className="gap-2 flex flex-col order-2 md:order-1">
              <BlurFadeText
                as="h1"
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
                yOffset={8}
                text={`Hi, I'm ${DATA.displayName}`}
              />
              <BlurFadeText
                className="text-muted-foreground max-w-[600px] md:text-lg lg:text-xl"
                delay={BLUR_FADE_DELAY}
                text={DATA.description}
                highlight="grow"
              />
            </div>
            <BlurFade
              delay={BLUR_FADE_DELAY}
              className="relative isolate order-1 md:order-2"
            >
              <div className="relative z-10 w-fit">
                <img
                  src={DATA.avatarUrl}
                  alt={`Portrait of ${DATA.name}`}
                  width={256}
                  height={256}
                  fetchPriority="high"
                  decoding="async"
                  className="size-24 md:size-32 rounded-full border object-cover shadow-lg ring-4 ring-muted"
                />
                <AvailableIsland />
              </div>
            </BlurFade>
          </div>
          <BlurFade delay={BLUR_FADE_DELAY * 2} yOffset={8}>
              <div
                data-hero-cta
                className="flex flex-wrap items-center gap-x-3 gap-y-2"
              >
                <a
                  href={`mailto:${DATA.contact.email}?subject=Project%20enquiry`}
                  className="pressable-primary inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <Mail className="size-4" aria-hidden />
                  Email me about your project
                </a>
                <a
                  href="/projects"
                  className="pressable inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-background/60 px-5 text-sm font-semibold text-foreground transition hover:border-primary/50 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  See my work
                  <ArrowDown className="size-4" aria-hidden />
                </a>
                <a
                  href="/resume"
                  download="muhammad-mushfiq-resume.pdf"
                  className="pressable inline-flex min-h-11 items-center gap-2 rounded-[10px] border border-border bg-background px-5 text-sm font-medium text-foreground transition hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <Download className="size-4" aria-hidden />
                  Download Resume
                </a>
                <button
                  type="button"
                  data-copy-email={DATA.contact.email}
                  aria-label={`Copy email address ${DATA.contact.email}`}
                  className="pressable inline-flex min-h-11 min-w-[7.5rem] items-center justify-center gap-1.5 rounded-full px-3 text-sm text-muted-foreground transition hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <Copy className="size-3.5" aria-hidden />
                  <span data-copy-label aria-live="polite">
                    Copy email
                  </span>
                </button>
              </div>
          </BlurFade>
          <StatRow />
        </div>
      </section>
      <section id="about" className="cv-auto-sm">
        <div className="flex min-h-0 flex-col gap-y-4">
          <h2 className="text-xl font-bold">About</h2>
          <AboutExpandable summary={DATA.summary} />
        </div>
      </section>
      <section id="why-me" className="cv-auto-sm">
        <div className="flex min-h-0 flex-col gap-y-4">
          <Reveal>
            <h2 className="text-xl font-bold">Why Work With Me</h2>
          </Reveal>
          <div className="grid gap-3">
            {DATA.whyMe.map((paragraph, id) => (
              <Reveal key={paragraph.slice(0, 24)} delay={id * 70}>
                <div className="border bg-background border-border ring-2 ring-border/20 rounded-xl p-4">
                  <p className="text-sm text-muted-foreground">{paragraph}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section id="work" className="cv-auto-sm">
        <div className="flex min-h-0 flex-col gap-y-6">
          <Reveal>
            <h2 className="text-xl font-bold">Work Experience</h2>
          </Reveal>
          <Reveal delay={80}>
            <WorkSection />
          </Reveal>
        </div>
      </section>
      <section id="skills" className="cv-auto">
        <div className="flex min-h-0 flex-col gap-y-5">
          <Reveal>
            <h2 className="text-xl font-bold">Skills</h2>
          </Reveal>

          {/* What I do — services */}
          <div className="flex min-h-0 flex-col gap-y-3">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                What I do
              </p>
            </Reveal>
            <ServicesAccordion />
          </div>

          {/* Technologies — core-stack highlights, expandable to full stack */}
          <div className="flex min-h-0 flex-col gap-y-3">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Technologies
              </p>
            </Reveal>
            <div id="tech-stack" data-expanded="false" className="flex flex-col gap-y-3">
              <div className="core-stack-wrap">
                <CoreStack />
              </div>
              <TechStackShell />
            </div>
          </div>
        </div>
      </section>
      <section id="projects" className="cv-auto-sm">
        <div className="flex min-h-0 flex-col gap-y-4">
          <Reveal>
            <h2 className="text-xl font-semibold">Selected projects</h2>
          </Reveal>
          <Reveal delay={60}>
            <div className="border bg-background border-border rounded-xl p-5 flex flex-col items-start gap-3">
              <p className="text-sm text-muted-foreground">Real products I have built and run myself, including Health Beauty Line and Voice Hisab Khata. They now have their own page.</p>
              <a href="/projects" className="pressable-primary inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">View projects</a>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="demos" className="cv-auto-sm">
        <div className="flex min-h-0 flex-col gap-y-4">
          <Reveal>
            <h2 className="text-xl font-semibold">Complete demo websites</h2>
          </Reveal>
          <p className="text-sm text-muted-foreground">Six complete landing-page demos I built as samples of my website work. Open any of them and click through.</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["Vowline — Wedding Planning", "/demos/vowline.html", "Vendor search, planning tools, a real-wedding gallery, and a registry."],
              ["GlowSkin Clinic — Skincare", "/demos/glowskin-clinic.html", "Treatments, pricing, a booking form, and FAQ."],
              ["Luxe Salon & Spa — Salon", "/demos/luxe-salon-spa.html", "Services, pricing, a gallery, opening hours, and a booking form."],
              ["IronPeak Gym — Fitness", "/demos/ironpeak-gym.html", "Training programs, membership pricing, a class schedule, and a join form."],
              ["Saffron Table — Restaurant", "/demos/saffron-table-restaurant.html", "A tabbed menu, a gallery, and a reservation form."],
              ["Seaside Pearl Resort — Hotel", "/demos/seaside-pearl-resort.html", "Rooms, amenities, a gallery, and a booking widget with live price calculation."],
            ].map(([title, href, description]) => (
              <a key={href} href={href} className="block border bg-background border-border rounded-xl p-5 hover:border-primary/50 transition-colors">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{description}</p>
                <span className="mt-3 inline-block text-sm font-medium text-primary underline underline-offset-4">Open demo</span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section id="ask-ai" className="cv-auto">
        <Reveal>
          <AskAiLazy />
        </Reveal>
      </section>

      <section id="services" className="cv-auto">
        <div className="flex min-h-0 flex-col gap-y-4">
          <Reveal>
            <h2 className="text-xl font-semibold">Services</h2>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {DATA.pricing.map((item, index) => (
              <Reveal key={item.service} delay={index * 60}>
                <div className="h-full flex flex-col border bg-background border-border rounded-xl p-5">
                  <h3 className="font-semibold">{item.service}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                  <a href="#contact" data-smooth-scroll="contact" className="mt-auto pt-4 inline-block text-sm font-medium text-primary underline underline-offset-4 hover:opacity-70">Start a project</a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section id="pricing" className="cv-auto">
        <div className="flex min-h-0 flex-col gap-y-6">
          <Reveal>
            <h2 className="text-xl font-semibold">Pricing</h2>
          </Reveal>
          <Reveal delay={60}>
            <p className="text-muted-foreground">
              Fixed prices for websites and landing pages. Everything else is
              priced per project. Get in touch.
            </p>
          </Reveal>
          {DATA.pricing.map((item) => (
            <div key={item.service} className="flex min-h-0 flex-col gap-y-3">
              <h3 className="font-semibold">{item.service}</h3>
              {item.tiers.length > 0 ? (
                <div className="grid gap-3 sm:grid-cols-3">
                  {item.tiers.map((tier) => (
                    <div key={tier.name} className="border bg-background border-border rounded-xl p-5 flex flex-col gap-2 h-full">
                      <span className="text-sm font-medium">{tier.name}</span>
                      <span className="text-2xl font-semibold tracking-tight">{tier.price}</span>
                      <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                        {tier.features.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                      <a href="#contact" data-smooth-scroll="contact" className="mt-auto pt-3 text-sm font-medium text-primary underline underline-offset-4 hover:opacity-70">Start a project</a>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm font-medium">{item.note}</p>
              )}
            </div>
          ))}
        </div>
      </section>
      <section id="testimonials" className="cv-auto-sm">
        <div className="flex min-h-0 flex-col gap-y-4">
          <Reveal>
            <h2 className="text-xl font-semibold">Testimonials</h2>
          </Reveal>
          <Reveal delay={60}>
            <div className="border bg-background border-border rounded-xl p-5">
              <p className="text-sm text-muted-foreground">Client testimonials will be published here as projects complete. No placeholder quotes: the work above is live and verifiable, including Health Beauty Line and NPC Automators projects.</p>
              <a href="#contact" data-smooth-scroll="contact" className="mt-3 inline-block text-sm font-medium text-primary underline underline-offset-4">Be the first featured client</a>
            </div>
          </Reveal>
        </div>
      </section>
      <section id="blog" className="cv-auto-sm">
        <div className="flex min-h-0 flex-col gap-y-4">
          <Reveal>
            <h2 className="text-xl font-semibold">Blog</h2>
          </Reveal>
          <Reveal delay={60}>
            <a href="https://healthbeautyline.xyz/blog" target="_blank" rel="noopener noreferrer" className="block border bg-background border-border rounded-xl p-5 hover:border-primary/50 transition-colors">
              <h3 className="font-semibold">Health Beauty Line Blog</h3>
              <p className="mt-1 text-sm text-muted-foreground">Evidence-based skincare and wellness articles, written and published by me.</p>
              <span className="mt-3 inline-block text-sm font-medium text-primary underline underline-offset-4">Read the blog</span>
            </a>
          </Reveal>
        </div>
      </section>
      <section id="availability" className="cv-auto-sm">
        <div className="flex min-h-0 flex-col gap-y-4">
          <Reveal>
            <h2 className="text-xl font-semibold">Availability</h2>
          </Reveal>
          <Reveal delay={60}>
            <div className="border bg-background border-border rounded-xl p-5 flex flex-col gap-3">
              <p className="font-semibold">Available for new projects</p>
              <p className="text-sm text-muted-foreground">
                Clear and simple: I am open to new client work right now. I take on a small number of client projects at a time and handle each one personally, from first message to launch. If you are planning a website, landing page, video or automation project, email me early so I can check a slot for you.
              </p>
              <dl className="grid gap-2 text-sm sm:grid-cols-2">
                <div><dt className="font-medium">Status</dt><dd className="text-muted-foreground">Open to new projects</dd></div>
                <div><dt className="font-medium">Project types</dt><dd className="text-muted-foreground">Websites, landing pages, motion graphics &amp; AI automation</dd></div>
                <div><dt className="font-medium">Working style</dt><dd className="text-muted-foreground">Remote, online, wherever you are</dd></div>
                <div><dt className="font-medium">Based in</dt><dd className="text-muted-foreground">Bangladesh</dd></div>
              </dl>
              <div className="flex flex-wrap gap-3 pt-1">
                <a href={`mailto:${DATA.contact.email}?subject=Project%20enquiry`} className="pressable-primary inline-flex min-h-11 items-center gap-2 rounded-[10px] bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                  <Mail className="size-4" aria-hidden />
                  Email me about your project
                </a>
                <a href="#faq" data-smooth-scroll="faq" className="pressable inline-flex min-h-11 items-center rounded-[10px] border border-border bg-background px-5 text-sm font-medium text-foreground transition hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                  Read the FAQ
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <section id="faq" className="cv-auto">
        <div className="flex min-h-0 flex-col gap-y-4">
          <Reveal>
            <h2 className="text-xl font-semibold">Frequently asked questions</h2>
          </Reveal>
          <p className="text-sm text-muted-foreground">The questions clients ask most, answered plainly.</p>
          <div className="flex flex-col gap-2" data-accordion-group="faq">
            {[
              {
                q: "Are you available for new projects?",
                a: "Yes. I am available for new projects and take on a small number of client projects at a time, handling each one personally from first message to launch. Email healthbeautylinexyz@gmail.com to check a slot for your project.",
              },
              {
                q: "What services do you offer?",
                a: "Business websites, landing pages, motion graphics and short-form video, AI automation for messages, comments and orders, and content & SEO publishing. You can read more about each one in the Skills section above.",
              },
              {
                q: "How do we start working together?",
                a: "Email a short description of what you need. I reply with a clear scope and a fixed price for you to approve before any work begins, then I design, build and launch the project personally.",
              },
              {
                q: "How is the price decided?",
                a: "Website and landing page packages have fixed prices in the Pricing section. Everything else is quoted individually after we agree the scope. You approve the fixed price before work starts. There is no hourly billing and no surprise costs.",
              },
              {
                q: "Can you work with clients outside Bangladesh?",
                a: "Yes. I am based in Bangladesh and work with clients online, so everything from the first message to launch happens over email and chat, wherever you are.",
              },
              {
                q: "What do you need from me to get started?",
                a: "A short description of your business and what you want the project to achieve, plus any text, images or brand files you already have. If you do not have those yet, we can agree what needs to be created as part of the scope.",
              },
              {
                q: "Can we discuss the project in Bangla?",
                a: "Yes. I work in both English and Bangla, so you can discuss your project in whichever language suits you.",
              },
            ].map((item, index) => {
              const open = index === 0;
              const panelId = `faq-panel-${index}`;
              return (
                <div
                  key={item.q}
                  data-accordion-item
                  data-open={open ? "true" : "false"}
                  className="group overflow-hidden rounded-xl border bg-background ring-2 transition-colors border-border ring-border/20 data-[open=true]:border-primary/40 data-[open=true]:ring-primary/15"
                >
                  <button
                    type="button"
                    data-accordion-button
                    aria-expanded={open}
                    aria-controls={panelId}
                    className="pressable flex min-h-14 w-full cursor-pointer items-center gap-3 px-3 py-2 text-left hover:bg-primary/5 active:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset group-data-[open=true]:bg-primary/5"
                  >
                    <span className="min-w-0 flex-1 text-sm font-semibold text-foreground sm:text-[15px]">{item.q}</span>
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full border transition-colors border-border text-muted-foreground group-data-[open=true]:border-primary/40 group-data-[open=true]:bg-primary/10 group-data-[open=true]:text-primary">
                      <ChevronDown className="size-4 transition-transform duration-300 group-data-[open=true]:rotate-180" aria-hidden="true" />
                    </span>
                  </button>
                  <div id={panelId} aria-hidden={!open} className={open ? "collapsible open" : "collapsible"}>
                    <div>
                      <p className="px-3 pb-4 pr-4 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section id="privacy" className="cv-auto">
        <div className="flex min-h-0 flex-col gap-y-4">
          <Reveal>
            <h2 className="text-xl font-semibold">Privacy Policy</h2>
          </Reveal>
          <Reveal delay={60}>
            <div className="border bg-background border-border rounded-xl p-5 flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground">
              <p className="font-semibold text-foreground">Your privacy on this site</p>
              <p>A short, plain policy for this portfolio page.</p>
              <h3 className="font-semibold text-foreground">What this site collects</h3>
              <p>This is a static portfolio page. It has no account system and no analytics or advertising trackers added by me, and it does not set tracking cookies. Browsing this page does not send me your name, email address or anything you type. The only exception is the contact form described below, which sends only what you choose to submit.</p>
              <h3 className="font-semibold text-foreground">Contact form</h3>
              <p>If you use the contact form, the name, email address, subject and message you enter are sent through FormSubmit, a third-party form delivery service, to my inbox at healthbeautylinexyz@gmail.com. FormSubmit receives that information in order to deliver it, so its own privacy policy also applies to the delivery. I use what you send only to reply to you and to discuss or carry out work you ask about, and I do not sell your information. Please do not include passwords or other sensitive information in the form.</p>
              <h3 className="font-semibold text-foreground">Ask AI</h3>
              <p>Questions you type into the Ask AI box are answered from the facts on this page in your own browser. Your questions are not sent to me. When you send your first question, your browser may download a small AI model from a public content delivery network, which will see the usual technical request information, such as your IP address, as with any file download.</p>
              <h3 className="font-semibold text-foreground">External links</h3>
              <p>Links on this page lead to other websites, including Health Beauty Line, NPC Automators, GitHub, LinkedIn, Instagram, Claude and ChatGPT. Those sites have their own privacy policies, and this policy does not cover them.</p>
              <h3 className="font-semibold text-foreground">If you email me</h3>
              <p>If you contact me by email, I receive the information you choose to send, such as your email address and details about your project. I use it only to reply to you and to discuss or carry out work you ask about. I do not sell your information.</p>
              <h3 className="font-semibold text-foreground">Questions</h3>
              <p>For any privacy question about this site, email healthbeautylinexyz@gmail.com.</p>
              <p>Last updated: 19 December 2026</p>
            </div>
          </Reveal>
        </div>
      </section>
      <section id="contact" className="cv-auto pt-5">
        <Reveal>
          <ContactSection />
        </Reveal>
      </section>
      <Reveal>
        <div className="flex flex-col items-center gap-3">
          <p className="text-2xl font-semibold tracking-tight">Mushfiq</p>
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <a href="#hero" data-smooth-scroll="hero" className="hover:text-primary underline-offset-4 hover:underline">Home</a>
            <a href="#about" data-smooth-scroll="about" className="hover:text-primary underline-offset-4 hover:underline">About</a>
            <a href="/projects" className="hover:text-primary underline-offset-4 hover:underline">Projects</a>
            <a href="#services" data-smooth-scroll="services" className="hover:text-primary underline-offset-4 hover:underline">Services</a>
            <a href="#pricing" data-smooth-scroll="pricing" className="hover:text-primary underline-offset-4 hover:underline">Pricing</a>
            <a href="#availability" data-smooth-scroll="availability" className="hover:text-primary underline-offset-4 hover:underline">Availability</a>
            <a href="#faq" data-smooth-scroll="faq" className="hover:text-primary underline-offset-4 hover:underline">FAQ</a>
            <a href="#privacy" data-smooth-scroll="privacy" className="hover:text-primary underline-offset-4 hover:underline">Privacy Policy</a>
            <a href="#contact" data-smooth-scroll="contact" className="hover:text-primary underline-offset-4 hover:underline">Contact</a>
          </nav>
          <footer className="text-center text-sm text-muted-foreground">
            © <span data-year>2026</span> Muhammad Mushfiq. All rights reserved.
            <span className="block mt-1 text-xs">The text and project descriptions on this site belong to Muhammad Mushfiq and may not be copied or reused without permission.</span>
          </footer>
        </div>
      </Reveal>
    </main>
  );
}
