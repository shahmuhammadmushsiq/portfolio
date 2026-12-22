import { ContributionGrid } from "@/components/magicui/contribution-grid";
import Navbar from "@/components/navbar";
import Interactions from "@/components/interactions";
import { DATA } from "@/data/resume";
import type { Metadata, Viewport } from "next";
import "./globals.css";

const TITLE = "Muhammad Mushfiq - Web Developer, Motion Graphics & AI Automation";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: TITLE,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.metaDescription,
  authors: [{ name: DATA.name, url: DATA.url }],
  creator: DATA.name,
  publisher: DATA.name,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: ["/favicon.svg"],
  },
  openGraph: {
    title: TITLE,
    description: DATA.metaDescription,
    url: DATA.url,
    siteName: DATA.name,
    locale: "en_US",
    type: "profile",
    firstName: "Muhammad",
    lastName: "Mushfiq",
    username: "shahmuhammadmushsiq",
    images: [
      { url: "/og.svg", width: 1200, height: 630, alt: DATA.name },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: TITLE,
    description: DATA.metaDescription,
    card: "summary_large_image",
    images: ["/og.svg"],
  },
};

// Structured data for search + answer engines (SEO/AEO/GEO): who he
// is, what he offers, and the same Q&A the Ask AI section answers —
// all facts taken from this portfolio, nothing invented.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${DATA.url}/#person`,
      name: DATA.name,
      url: DATA.url,
      image: `${DATA.url}/og.svg`,
      email: `mailto:${DATA.contact.email}`,
      jobTitle: "Founder & Editor, Health Beauty Line",
      description: DATA.metaDescription,
      address: { "@type": "PostalAddress", addressCountry: "BD" },
      worksFor: [
        {
          "@type": "Organization",
          name: "Health Beauty Line",
          url: "https://healthbeautyline.xyz",
        },
        {
          "@type": "Organization",
          name: "NPC Automators",
          url: "https://npcautomators.com",
        },
      ],
      makesOffer: [
        "Business Websites",
        "Landing Pages",
        "Motion Graphics & Video",
        "AI Automation",
        "Content & SEO Publishing",
        "Digital Marketing",
      ].map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
      })),
      knowsAbout: [
        "Web development",
        "Motion graphics",
        "AI automation",
        "Content & SEO publishing",
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Next.js",
        "Python",
        "Remotion",
        "FFmpeg",
        "WordPress",
        "Figma",
        "Godot",
      ],
      sameAs: [
        DATA.contact.social.LinkedIn.url,
        DATA.contact.social.GitHub.url,
        DATA.contact.social.Instagram.url,
        "https://healthbeautyline.xyz",
        "https://npcautomators.com",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${DATA.url}/#website`,
      url: DATA.url,
      name: DATA.name,
      description: DATA.metaDescription,
      inLanguage: "en",
      publisher: { "@id": `${DATA.url}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${DATA.url}/#profilepage`,
      url: DATA.url,
      name: TITLE,
      isPartOf: { "@id": `${DATA.url}/#website` },
      about: { "@id": `${DATA.url}/#person` },
      mainEntity: { "@id": `${DATA.url}/#person` },
      inLanguage: "en",
    },
    {
      "@type": "FAQPage",
      "@id": `${DATA.url}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Who is Muhammad Mushfiq?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Muhammad Mushfiq is the founder and editor of Health Beauty Line, an English, evidence-based skincare and wellness publication. He builds websites, motion graphics and AI automation, works with the NPC Automators team on Nook and Sidra, and built Voice Hisab Khata, a Bangla voice-note ledger app for small shopkeepers.",
          },
        },
        {
          "@type": "Question",
          name: "What services does Muhammad Mushfiq offer?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Business websites, landing pages, motion graphics and short-form video, AI automation for messages, comments and orders, and content & SEO publishing.",
          },
        },
        {
          "@type": "Question",
          name: "What is Health Beauty Line?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Health Beauty Line (healthbeautyline.xyz) is Muhammad Mushfiq's own publication: evidence-based journal articles on skincare, sleep, gut health and clean living, plus interactive calculators, a Book Shelf and a curated Shop. He designed, built and runs the whole site.",
          },
        },
        {
          "@type": "Question",
          name: "What technologies does Muhammad Mushfiq use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "His core stack is HTML, CSS, JavaScript, React, Next.js, Python, Remotion, FFmpeg, Git & GitHub, WordPress, Figma and Godot.",
          },
        },
        {
          "@type": "Question",
          name: "Is Muhammad Mushfiq available for new projects?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. He is available for new projects and takes on a small number of client projects at a time, handling each one personally from first message to launch.",
          },
        },
        {
          "@type": "Question",
          name: "How can I contact Muhammad Mushfiq?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Email ${DATA.contact.email}, connect on LinkedIn (${DATA.contact.social.LinkedIn.url}), or find him on GitHub (${DATA.contact.social.GitHub.url}).`,
          },
        },
      ],
    },
  ],
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        {/* Theme init before paint: stored choice wins, otherwise
            follow the device's prefers-color-scheme. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('theme');" +
              "if(t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches))" +
              "{document.documentElement.classList.add('dark');" +
              "document.documentElement.style.colorScheme='dark'}}catch(e){}",
          }}
        />
        {/* Enable scroll-reveal hidden state only when JS runs, with a
            failsafe that reveals everything if hydration never happens. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js-reveal');" +
              "window.__revealFailsafe=setTimeout(function(){" +
              "document.documentElement.classList.add('reveal-all')},3500);",
          }}
        />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased relative">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
          >
            Skip to content
          </a>
          {/* Animated GitHub-contribution-style dot grid behind the hero,
              both modes; feathered fade before the text below. */}
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 z-0 h-[170px] overflow-hidden sm:h-[230px]"
          >
            <ContributionGrid
              className="h-full w-full"
              cellSize={5}
              gap={4}
              maxOpacity={0.72}
              fadeStart={0.42}
              fadeEnd={0.96}
            />
          </div>
          <div id="main-content" tabIndex={-1} className="relative z-10 max-w-2xl mx-auto py-12 pb-24 sm:py-24 px-6 outline-none">
            {children}
          </div>
          <Navbar />
          <Interactions />
      </body>
    </html>
  );
}
