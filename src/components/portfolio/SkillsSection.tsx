import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Maximize2, Pause, Play } from "lucide-react";
import FullScreenSectionView from "./FullScreenSectionView";
import { PORTFOLIO_ACTION_EVENT, type PortfolioAction } from "./portfolioControl";

const skillCategories = [
  {
    title: "Languages",
    skills: ["C++", "C", "Java 8+", "Python 3", "TypeScript", "JavaScript", "SQL", "MongoDB", "Golang"],
  },
  {
    title: "Robotics & Automation",
    skills: [
      "Inverse Kinematics",
      "Motion Planning",
      "Dijkstra's Algorithm",
      "Robotics Simulation",
      "Three.js",
      "Automation Anywhere",
      "RPA",
      "UiPath",
      "Make.com",
      "n8n",
    ],
  },
  {
    title: "AI & ML",
    skills: [
      "PyTorch",
      "Torchvision",
      "TensorFlow",
      "Hugging Face",
      "scikit-learn",
      "NumPy",
      "Pandas",
      "spaCy",
      "NLTK",
      "Computer Vision",
      "NLP",
      "LLMs & Agentic AI",
    ],
  },
  {
    title: "Web, APIs & Frameworks",
    skills: [
      "FastAPI",
      "Flask",
      "Streamlit",
      "Next.js 15",
      "React 19",
      "Node.js",
      "Vite",
      "Tailwind CSS",
      "Supabase",
      "REST APIs",
      "Chart.js",
      "Recharts",
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "GitHub Actions", "Vercel"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Jupyter Notebook", "VS Code", "Power BI", "MediaPipe", "Monaco Editor"],
  },
  {
    title: "Core CS Concepts",
    skills: ["DSA (500+ Solved)", "Operating Systems", "OOPs", "Computer Networks", "DBMS", "System Design"],
  },
  {
    title: "Soft Skills",
    skills: ["Problem-Solving", "Analytical Thinking", "Adaptability", "Collaboration"],
  },
];

type SkillTag = { skill: string; category: string };

const toTags = (titles: string[]): SkillTag[] =>
  titles.flatMap((title) => {
    const found = skillCategories.find((c) => c.title === title);
    return found ? found.skills.map((skill) => ({ skill, category: title })) : [];
  });

const rowOne = toTags(["Languages", "Cloud & DevOps"]);
const rowTwo = toTags(["Robotics & Automation", "Tools"]);
const rowThree = toTags(["AI & ML", "Web, APIs & Frameworks", "Core CS Concepts"]);
const totalSkillCount = skillCategories.reduce((sum, c) => sum + c.skills.length, 0);

const SkillMarqueeRow = ({
  items,
  direction,
}: {
  items: SkillTag[];
  direction: "left" | "right";
}) => (
  <div className="marquee-row overflow-hidden motion-reduce:overflow-x-auto">
    <div
      className={`${
        direction === "left" ? "marquee-track-left" : "marquee-track-right"
      } flex w-max will-change-transform`}
    >
      {[0, 1].map((copy) =>
        items.map((item) => (
          <div
            key={`${copy}-${item.category}-${item.skill}`}
            className="pr-2 shrink-0"
            aria-hidden={copy === 1 || undefined}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-card/80 hover:border-primary/45 hover:text-primary text-xs font-medium text-foreground/90 whitespace-nowrap transition-colors">
              <span className="h-1.5 w-1.5 rounded-full bg-primary/80 shrink-0" />
              <span>{item.skill}</span>
            </span>
          </div>
        ))
      )}
    </div>
  </div>
);

const SkillsSection = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);

  useEffect(() => {
    const handler = (event: Event) => {
      const action = (event as CustomEvent<PortfolioAction>).detail;
      if (action?.openSkillsFullScreen) {
        setIsFullScreen(true);
      }
    };
    window.addEventListener(PORTFOLIO_ACTION_EVENT, handler);
    return () => window.removeEventListener(PORTFOLIO_ACTION_EVENT, handler);
  }, []);

  return (
    <section id="skills" className="py-12 px-6 scroll-mt-12">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between gap-3 mb-5"
        >
          <button
            type="button"
            onClick={() => setIsFullScreen(true)}
            className="text-left group focus:outline-none"
          >
            <h2 className="text-2xl font-bold group-hover:text-primary transition-colors">
              <span className="text-primary mr-2">●</span> Skills
            </h2>
          </button>
          <button
            type="button"
            onClick={() => setIsFullScreen(true)}
            aria-label="Open Skills in full screen"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border bg-secondary/40 hover:border-primary/40 hover:text-primary text-xs font-mono text-muted-foreground transition-colors shrink-0"
          >
            <Maximize2 size={12} />
            <span>Full View</span>
          </button>
        </motion.div>

        {/* Floating Skills Window */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`glass rounded-2xl py-4 relative overflow-hidden shadow-lg ${
            isPaused ? "marquee-paused" : ""
          }`}
        >
          {/* Header bar */}
          <div className="px-4 pb-3 mb-3 border-b border-border/60 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[11px] font-mono text-muted-foreground min-w-0">
              <span className="relative flex h-2 w-2 shrink-0">
                {!isPaused && (
                  <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 animate-ping" />
                )}
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              <span className="truncate">
                {totalSkillCount} skills · {skillCategories.length} categories · Hover to pause
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-pressed={isPaused}
              aria-label={isPaused ? "Resume floating skills" : "Pause floating skills"}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-border bg-secondary/50 hover:border-primary/40 hover:text-primary text-[11px] font-mono text-muted-foreground transition-colors shrink-0"
            >
              {isPaused ? <Play size={11} /> : <Pause size={11} />}
              <span>{isPaused ? "Play" : "Pause"}</span>
            </button>
          </div>

          {/* 3 Opposing Marquee Rows */}
          <div className="marquee-mask space-y-2.5 overflow-hidden">
            <SkillMarqueeRow items={rowOne} direction="left" />
            <SkillMarqueeRow items={rowTwo} direction="right" />
            <SkillMarqueeRow items={rowThree} direction="left" />
          </div>
        </motion.div>
      </div>

      {/* Full Screen Categorized Skills View */}
      <FullScreenSectionView
        isOpen={isFullScreen}
        onClose={() => setIsFullScreen(false)}
        title="Skills"
        subtitle="Complete technical stack across Robotics, Automation, AI/ML, Full-Stack, Cloud, and Core CS."
        count={totalSkillCount}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skillCategories.map((cat, index) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: index * 0.03 }}
              className="rounded-xl border border-border bg-card/75 p-5"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="text-sm font-bold text-foreground">{cat.title}</h3>
                <span className="px-2 py-0.5 text-[10px] font-mono rounded-full border border-primary/30 bg-primary/10 text-primary">
                  {cat.skills.length}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-md border border-border bg-secondary text-xs text-muted-foreground hover:text-foreground hover:border-primary/30 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </FullScreenSectionView>
    </section>
  );
};

export default SkillsSection;
