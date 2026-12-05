import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { Bot, Clapperboard, Code, Film, Megaphone, Palette, Search, Smartphone, Wand } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";

export const DATA = {
  name: "Muhammad Mushfiq",
  displayName: "Mushfiq",
  initials: "MM",
  url: "https://portfolio-j8c4.onrender.com/",
  location: "Bangladesh",
  locationLink: "https://www.google.com/maps/place/Bangladesh",
  description:
    "Founder of Health Beauty Line. I build websites, motion graphics, and AI automation for health and beauty brands.",
  summary:
    "I founded [Health Beauty Line](https://healthbeautyline.xyz), a science-backed health and beauty journal. It now has 31 research-checked articles, a YouTube channel with long-form videos and Shorts, and the HBL Daily app. Alongside that, I build websites, motion graphics, and AI automation for health and beauty brands. The [projects below](#projects) are my live dynamic website and complete landing-page demos I built as samples of that work.",
  avatarUrl: "data:image/jpeg;base64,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",
  skills: [
    { name: "Motion Graphics", icon: Clapperboard, group: "services" },
    { name: "Website Development", icon: Code, group: "services" },
    { name: "AI Automation", icon: Bot, group: "services" },
    { name: "Vibe Coding", icon: Wand, group: "services" },
    { name: "Video Editing", icon: Film, group: "services" },
    { name: "Graphics Design", icon: Palette, group: "services" },
    { name: "App Development", icon: Smartphone, group: "services" },
    { name: "SEO", icon: Search, group: "services" },
    { name: "Digital Marketing", icon: Megaphone, group: "services" },
    { name: "Next.js", icon: NextjsIconDark, group: "technologies" },
    { name: "React", icon: ReactLight, group: "technologies" },
    { name: "TypeScript", icon: Typescript, group: "technologies" },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "https://healthbeautyline.xyz/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "muhammadmushfiq911@gmail.com",
    social: {
      Telegram: {
        name: "Telegram",
        url: "https://t.me/Shahmuhammadmushfique",
        icon: Icons.telegram,
        navbar: true,
      },
      Email: {
        name: "Email",
        url: "mailto:muhammadmushfiq911@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Health Beauty Line",
      href: "https://healthbeautyline.xyz",
      badges: [],
      location: "Bangladesh",
      title: "Founder",
      logoUrl: "/projects/hbl-icon.png",
      start: "2026",
      end: "Present",
      description:
        "I run Health Beauty Line end to end: I research and publish its articles, produce its YouTube videos, and built its website and the HBL Daily app. I also take on website, motion-graphics, and AI-automation work for other health and beauty brands.",
    },
  ],
  education: [],
  projects: [
    {
      title: "Health Beauty Line — Dynamic Website",
      href: "https://healthbeautyline.xyz",
      dates: "2026 – Present",
      active: true,
      description:
        "My own live health and beauty journal — 31 research-checked articles, a blog reader and shop, built with React, Vite and Express. The full dynamic website I run myself.",
      technologies: ["Dynamic Website", "React", "Vite", "Express"],
      links: [
        {
          type: "Website",
          href: "https://healthbeautyline.xyz",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/hbl-icon.png",
      video: "",
    },
    {
      title: "Vowline — Wedding Planning",
      href: "/demos/vowline.html",
      dates: "Nov 2026",
      active: true,
      description:
        "A wedding-planning website in the style of The Knot — vendor search, planning tools, a real-wedding gallery, and a registry.",
      technologies: ["Landing Page", "HTML", "CSS", "JavaScript"],
      links: [
        {
          type: "Website",
          href: "/demos/vowline.html",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/vowline.jpg",
      video: "",
    },
    {
      title: "GlowSkin Clinic — Skincare",
      href: "/demos/glowskin-clinic.html",
      dates: "Nov 2026",
      active: true,
      description:
        "A skincare-clinic website with treatments, pricing, a booking form, and FAQ.",
      technologies: ["Landing Page", "HTML", "CSS", "JavaScript"],
      links: [
        {
          type: "Website",
          href: "/demos/glowskin-clinic.html",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/glowskin.webp",
      video: "",
    },
    {
      title: "Luxe Salon & Spa — Salon",
      href: "/demos/luxe-salon-spa.html",
      dates: "Nov 2026",
      active: true,
      description:
        "A salon and spa website with services, pricing, a gallery, opening hours, and a booking form.",
      technologies: ["Landing Page", "HTML", "CSS", "JavaScript"],
      links: [
        {
          type: "Website",
          href: "/demos/luxe-salon-spa.html",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/luxe.jpg",
      video: "",
    },
    {
      title: "IronPeak Gym — Fitness",
      href: "/demos/ironpeak-gym.html",
      dates: "Nov 2026",
      active: true,
      description:
        "A gym website with training programs, membership pricing, a class schedule, and a join form.",
      technologies: ["Landing Page", "HTML", "CSS", "JavaScript"],
      links: [
        {
          type: "Website",
          href: "/demos/ironpeak-gym.html",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/ironpeak.jpg",
      video: "",
    },
    {
      title: "Saffron Table — Restaurant",
      href: "/demos/saffron-table-restaurant.html",
      dates: "Nov 2026",
      active: true,
      description:
        "A fine-dining restaurant website with a tabbed menu, a gallery, and a reservation form.",
      technologies: ["Landing Page", "HTML", "CSS", "JavaScript"],
      links: [
        {
          type: "Website",
          href: "/demos/saffron-table-restaurant.html",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/saffron.jpg",
      video: "",
    },
    {
      title: "Seaside Pearl Resort — Hotel",
      href: "/demos/seaside-pearl-resort.html",
      dates: "Nov 2026",
      active: true,
      description:
        "A hotel website with rooms, amenities, a gallery, and a booking widget with live price calculation.",
      technologies: ["Landing Page", "HTML", "CSS", "JavaScript"],
      links: [
        {
          type: "Website",
          href: "/demos/seaside-pearl-resort.html",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/seaside.jpg",
      video: "",
    },
  ],
  whyMe: [
    "Every project here is real work — open it, click through it, judge it for yourself. No mockups, no borrowed screenshots. And I run a live website of my own, Health Beauty Line, so everything I offer is something I already do, every day, in the real world.",
    "Your business is personal to you. So I treat every project like it matters — because to you, it does. You talk directly to the person building your website. No agency layers, no being passed from one stranger to another, no ticket numbers.",
    "One person for your website, your videos, your automation, and your search rankings. That means less money spent, less time lost, and nothing lost between five different freelancers. Fixed prices, clear delivery times, and six complete demo websites as proof of what you get.",
  ],
  pricing: [
    {
      service: "Website",
      description:
        "A complete website for your business — services, gallery, menu or pricing, location and contact.",
      note: "",
      tiers: [
        {
          name: "Basic",
          price: "$100",
          features: [
            "1-page website",
            "Hero, services, about and contact",
            "Mobile-friendly design",
            "1 revision",
          ],
        },
        {
          name: "Standard",
          price: "$180",
          features: [
            "Up to 5 pages",
            "Gallery, menu or pricing section",
            "Contact form",
            "Basic on-page SEO setup",
            "2 revisions",
          ],
        },
        {
          name: "Premium",
          price: "$300",
          features: [
            "Up to 10 pages",
            "Everything in Standard",
            "Blog section and social media links",
            "3 revisions",
          ],
        },
      ],
    },
    {
      service: "Landing Page",
      description: "One page that turns visitors into customers.",
      note: "",
      tiers: [
        {
          name: "Basic",
          price: "$80",
          features: [
            "Hero, services and contact",
            "Mobile-friendly design",
            "1 revision",
          ],
        },
        {
          name: "Standard",
          price: "$90",
          features: [
            "Full one-page landing page",
            "Testimonials and pricing sections",
            "Contact form",
            "Basic on-page SEO setup",
            "2 revisions",
          ],
        },
        {
          name: "Premium",
          price: "$150",
          features: [
            "Everything in Standard",
            "Animations",
            "Social media links",
            "3 revisions",
          ],
        },
      ],
    },
    {
      service: "Motion Graphics",
      description:
        "Reels and short videos that explain your offer in under a minute.",
      note: "Contact for pricing",
      tiers: [],
    },
    {
      service: "Video Editing",
      description:
        "Clean cuts of raw footage into polished short videos.",
      note: "Contact for pricing",
      tiers: [],
    },
    {
      service: "AI Automation",
      description:
        "Lead capture, follow-ups and routine tasks handled for you.",
      note: "Contact for pricing",
      tiers: [],
    },
    {
      service: "SEO",
      description:
        "On-page SEO and search setup so customers find your site.",
      note: "Contact for pricing",
      tiers: [],
    },
    {
      service: "Digital Marketing",
      description:
        "Content, social media and search marketing for your business — the same work I do every day for Health Beauty Line.",
      note: "Contact for pricing",
      tiers: [],
    },
    {
      service: "Graphics Design",
      description:
        "Social posts, carousels, thumbnails and cards in your brand style.",
      note: "Contact for pricing",
      tiers: [],
    },
    {
      service: "App Development",
      description:
        "Simple mobile-friendly apps and web apps for your business.",
      note: "Contact for pricing",
      tiers: [],
    },
  ],
  hackathons: [],
} as const;
