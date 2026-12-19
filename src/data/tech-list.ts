// Plain technology list (name + category only, no icons/JSX) so
// client components can import it without pulling the whole resume
// data + icon set into the initial bundle. Mirrors the technologies
// in resume.tsx (Muhammad Mushfiq's core stack).
export interface TechItem {
  name: string;
  category: string;
}

export const TECH_ITEMS: TechItem[] = [
  { name: "HTML", category: "Languages" },
  { name: "CSS", category: "Languages" },
  { name: "JavaScript", category: "Languages" },
  { name: "Python", category: "Languages" },
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "WordPress", category: "Backend" },
  { name: "Remotion", category: "Video & Motion" },
  { name: "FFmpeg", category: "Video & Motion" },
  { name: "Git & GitHub", category: "DevOps & Tools" },
  { name: "Figma", category: "Design" },
  { name: "Godot", category: "Game Development" },
];
