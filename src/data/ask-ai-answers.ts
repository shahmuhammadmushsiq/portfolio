import { DATA } from "@/data/resume";
import { SERVICES } from "@/data/plain";

export interface AskAnswer {
  id: string;
  prompts: string[];
  keywords: string[];
  answer: string;
  /** Higher wins when keyword scores are otherwise close. */
  priority?: number;
}

const email = DATA.contact.email;
void SERVICES;

export const SUGGESTED_QUESTIONS = [
  { id: "who", label: "Who is Muhammad Mushfiq?" },
  { id: "services", label: "What services does he offer?" },
  { id: "health-beauty-line", label: "What is Health Beauty Line?" },
  { id: "technologies", label: "What technologies does he use?" },
  { id: "projects", label: "What projects has he built?" },
  { id: "contact", label: "How can I contact him?" },
] as const;

export const ASK_ANSWERS: AskAnswer[] = [
  {
    id: "who",
    prompts: [
      "Who is Muhammad Mushfiq?",
      "Tell me about Mushfiq",
      "Introduce Muhammad Mushfiq",
      "What does Mushfiq do for work?",
      "Give me a short summary of this person",
    ],
    keywords: ["who is", "about mushfiq", "introduce", "summary", "মুশফিক কে", "পরিচয়"],
    answer: "Muhammad Mushfiq is the founder and editor of Health Beauty Line, an English, evidence-based skincare and wellness publication built on one idea: science-backed, minus the hype. He builds websites, motion graphics and AI automation, works with the NPC Automators team on Nook and Sidra, and built Voice Hisab Khata, a Bangla voice-note ledger app for small shopkeepers. He is a computer science student from Bangladesh and takes on a small number of client projects at a time, handling each one personally.",
  },
  {
    id: "services",
    prompts: [
      "What services does he offer?",
      "How can Mushfiq help my business?",
      "What kind of work can I hire him for?",
      "List his services",
    ],
    keywords: ["services", "offer", "help my business", "hire him for", "সেবা", "কী কী কাজ"],
    answer: "His services are:\n• Business Websites\n• Landing Pages\n• Motion Graphics & Video\n• AI Automation\n• Content & SEO Publishing\n• Digital Marketing\nEmail healthbeautylinexyz@gmail.com with what you need.",
  },
  {
    id: "business-websites",
    prompts: [
      "Can he build a business website?",
      "I need a company website",
      "Do you make websites for small businesses?",
      "I want customers to find and contact my business online",
    ],
    keywords: ["business website", "company website", "website", "ওয়েবসাইট", "সাইট বানাতে"],
    answer: "Yes. A fast, clear website that explains what you do and makes it easy for customers to contact you, designed for your brand and built to work perfectly on phones. Website packages start at $100. Email healthbeautylinexyz@gmail.com with a little about your business.",
  },
  {
    id: "landing-page",
    prompts: [
      "Can he make a landing page?",
      "I need one page to promote my product",
      "Can you build a page for an offer or campaign?",
    ],
    keywords: ["landing page", "campaign page", "ল্যান্ডিং পেজ"],
    answer: "Yes. One focused page for one offer, with a strong headline, clear benefits and one obvious next step. Landing page packages start at $80. Email healthbeautylinexyz@gmail.com with the offer and who it is for.",
  },
  {
    id: "motion-graphics",
    prompts: [
      "Can he make motion graphics or videos?",
      "I need reels or short videos for my brand",
      "Do you edit videos?",
    ],
    keywords: ["motion graphics", "video", "reel", "ভিডিও", "মোশন"],
    answer: "Yes. Short-form videos and motion graphics with clean animation, sound design and a clear voiceover, the same standard he produces daily for Health Beauty Line. Email healthbeautylinexyz@gmail.com with what the video should explain.",
  },
  {
    id: "ai-automation",
    prompts: [
      "Can he build AI automation?",
      "I need a chatbot to answer customer messages",
      "Can AI take orders from comments?",
      "I want to automate repetitive work",
    ],
    keywords: ["ai automation", "chatbot", "automate", "অটোমেশন", "মেসেজের উত্তর"],
    answer: "Yes. Practical automation for replying to messages and comments, taking orders, and connecting the tools you already use. This is work he does with the NPC Automators team on Nook and Sidra. Email healthbeautylinexyz@gmail.com with the task that takes your team the most time.",
  },
  {
    id: "content-seo",
    prompts: [
      "Can he write articles or do SEO?",
      "I need content that ranks on Google",
      "Do you publish blog articles?",
    ],
    keywords: ["seo", "articles", "content", "blog writing", "আর্টিকেল"],
    answer: "Yes. Researched, evidence-based articles and pages that search engines can find and readers can trust, written and published the same way he runs Health Beauty Line. Email healthbeautylinexyz@gmail.com with your topic.",
  },
  {
    id: "digital-marketing",
    prompts: [
      "Can he do digital marketing?",
      "I need social media marketing",
      "How do I get more customers online?",
    ],
    keywords: ["digital marketing", "social media", "marketing", "মার্কেটিং"],
    answer: "Yes. Content, social media and search marketing for your business, the same work he does every day for Health Beauty Line. No ranking result is promised. Email healthbeautylinexyz@gmail.com with what you sell.",
  },
  {
    id: "pricing",
    prompts: [
      "How much does a website cost?",
      "What are his prices?",
      "How is the price decided?",
      "Is there a price list?",
    ],
    keywords: ["pricing", "price", "cost", "দাম", "খরচ"],
    answer: "Website packages are $100, $180 and $300. Landing page packages are $80, $90 and $150. Everything else is quoted per project after the scope is agreed. You approve the fixed price before work starts, with no hourly billing and no surprise costs.",
  },
  {
    id: "process",
    prompts: [
      "How do we start working together?",
      "What happens after I email him?",
      "What should I include in my first email?",
    ],
    keywords: ["start", "process", "first email", "শুরু"],
    answer: "Email a short description of what you need to healthbeautylinexyz@gmail.com. He replies with a clear scope and a fixed price for you to approve before any work begins, then designs, builds and launches the project personally.",
  },
  {
    id: "technologies",
    prompts: [
      "What technologies does he use?",
      "What is his tech stack?",
      "Which tools does he work in?",
    ],
    keywords: ["technologies", "tech stack", "tools", "টেকনোলজি"],
    answer: "His core stack is 12 tools he works in daily: HTML, CSS, JavaScript, React, Next.js, Python, Remotion, FFmpeg, Git & GitHub, WordPress, Figma and Godot.",
  },
  {
    id: "projects",
    prompts: [
      "What projects has he built?",
      "Show me his work",
      "What has he made?",
    ],
    keywords: ["projects", "built", "work examples", "প্রজেক্ট"],
    answer: "His selected projects are Health Beauty Line (healthbeautyline.xyz), his own evidence-based publication with articles, calculators, a Book Shelf and a Shop, and Voice Hisab Khata, a voice-first Bangla baki ledger app for small shopkeepers.",
  },
  {
    id: "health-beauty-line",
    prompts: [
      "What is Health Beauty Line?",
      "Tell me about his publication",
      "What does Health Beauty Line publish?",
    ],
    keywords: ["health beauty line", "hbl", "publication"],
    answer: "Health Beauty Line (healthbeautyline.xyz) is his own publication: journal articles on skincare, sleep, gut health and clean living, plus interactive calculators, a Book Shelf and a curated Shop. Science-backed skincare, minus the hype. He designed, built and runs the whole site.",
  },
  {
    id: "voice-hisab-khata",
    prompts: [
      "What is Voice Hisab Khata?",
      "Tell me about the ledger app",
      "What app did he build for shopkeepers?",
    ],
    keywords: ["voice hisab", "khata", "ledger", "baki", "বাকি", "খাতা"],
    answer: "Voice Hisab Khata is a voice-first baki (credit) ledger built for small shopkeepers in Bangladesh. Speak an entry in Bangla and the app keeps the record, no typing needed. It has a bilingual interface and works as a web app and an Android app.",
  },
  {
    id: "npc-automators",
    prompts: [
      "What is NPC Automators?",
      "What does he do at NPC Automators?",
      "What are Nook and Sidra?",
    ],
    keywords: ["npc automators", "nook", "sidra"],
    answer: "He works with the NPC Automators team (npcautomators.com) on Nook, a marketplace product, and Sidra, AI automation for Messenger and Instagram comments and orders. His work covers the affiliate system, seller management, research, planning and product specification.",
  },
  {
    id: "availability",
    prompts: [
      "Is he available for new projects?",
      "Can I hire him now?",
      "Is he open to work?",
    ],
    keywords: ["available", "availability", "hire", "open to work"],
    answer: "Yes, he is available for new projects. He takes on a small number of client projects at a time and handles each one personally, so email healthbeautylinexyz@gmail.com early to check a slot for your project.",
  },
  {
    id: "location-remote",
    prompts: [
      "Where is he based?",
      "Can he work with clients outside Bangladesh?",
      "Does he work remotely?",
    ],
    keywords: ["based", "location", "remote", "outside bangladesh", "কোথায়"],
    answer: "He is based in Bangladesh and works with clients online, so everything from the first message to launch happens over email and chat, wherever you are.",
  },
  {
    id: "languages",
    prompts: [
      "Can we discuss the project in Bangla?",
      "Which languages does he speak?",
    ],
    keywords: ["bangla", "language", "বাংলা"],
    answer: "Yes. He works in both English and Bangla, so you can discuss your project in whichever language suits you.",
  },
  {
    id: "resume",
    prompts: [
      "Can I see his resume?",
      "Where is his CV?",
    ],
    keywords: ["resume", "cv"],
    answer: "Yes, use the Download Resume button at the top of this page.",
  },
  {
    id: "contact",
    prompts: [
      "How can I contact him?",
      "What is his email?",
      "How do I reach Mushfiq?",
    ],
    keywords: ["contact", "email", "reach", "যোগাযোগ", "ইমেইল"],
    answer: "Email healthbeautylinexyz@gmail.com, use the Contact Me envelope at the top of this page, connect on LinkedIn (linkedin.com/in/shah-muhammad-mushfiq), or find him on GitHub (github.com/shahmuhammadmushsiq) and Instagram (@muhammad_mushfiq_hbl).",
  },
  {
    id: "social-links",
    prompts: [
      "Where can I find him online?",
      "What are his social links?",
    ],
    keywords: ["social", "linkedin", "github", "instagram"],
    answer: "LinkedIn: linkedin.com/in/shah-muhammad-mushfiq. GitHub: github.com/shahmuhammadmushsiq. Instagram: @muhammad_mushfiq_hbl. Websites: healthbeautyline.xyz and npcautomators.com.",
  },
  {
    id: "greeting",
    prompts: [
      "Hello",
      "Hi there",
      "Assalamu alaikum",
    ],
    keywords: ["hello", "hi", "salam", "আসসালামু"],
    answer: "Hello. Ask me about Mushfiq's work, services, projects, or how to contact him.",
  },
  {
    id: "thanks",
    prompts: [
      "Thank you",
      "Thanks a lot",
    ],
    keywords: ["thank", "ধন্যবাদ"],
    answer: "You are welcome. If you have a project in mind, email healthbeautylinexyz@gmail.com and he will reply.",
  },
];

export const ASK_FALLBACK =
  `I don't have that detail in the information on this portfolio. Try asking about Mushfiq's services, stack, projects, experience, or contact details, or email him at ${email}.`;

export function answerById(id: string) {
  return ASK_ANSWERS.find((entry) => entry.id === id)?.answer ?? ASK_FALLBACK;
}
