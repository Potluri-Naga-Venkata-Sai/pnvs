import { useState } from "react";
import { motion } from "framer-motion";
import {
  ScanSearch,
  Download,
  Award,
  FolderGit2,
  Check,
  Send,
} from "lucide-react";

// ─── JD Auto-Matcher Knowledge ─────────────────────────────

interface SkillSignal {
  label: string;
  keywords: string[];
  track: "robotics" | "aiml" | "both";
}

const PROFILE_SKILLS: SkillSignal[] = [
  { label: "Python", keywords: ["python", "python3"], track: "both" },
  { label: "C++", keywords: ["c++", "cpp"], track: "robotics" },
  { label: "Java", keywords: ["java"], track: "both" },
  { label: "SQL", keywords: ["sql", "mysql", "postgres", "postgresql", "duckdb"], track: "both" },
  { label: "TypeScript / JavaScript", keywords: ["typescript", "javascript", "js", "ts"], track: "both" },
  { label: "Inverse Kinematics", keywords: ["kinematics", "inverse kinematics", "ik", "6-axis", "robotic arm"], track: "robotics" },
  { label: "Motion Planning", keywords: ["motion planning", "path planning", "dijkstra", "collision", "robotics", "autonomous"], track: "robotics" },
  { label: "Automation Anywhere", keywords: ["automation anywhere", "a360"], track: "robotics" },
  { label: "UiPath", keywords: ["uipath"], track: "robotics" },
  { label: "RPA", keywords: ["rpa", "robotic process automation", "bot"], track: "robotics" },
  { label: "Make.com / n8n", keywords: ["make.com", "n8n", "workflow", "orchestration", "automation", "webhook", "webhooks"], track: "robotics" },
  { label: "HITL Workflows", keywords: ["human-in-the-loop", "hitl", "approval", "idempotency", "retry"], track: "robotics" },
  { label: "Three.js / Simulation", keywords: ["three.js", "threejs", "simulation", "simulator", "3d"], track: "robotics" },
  { label: "PyTorch", keywords: ["pytorch", "torchvision", "mobilenet"], track: "aiml" },
  { label: "TensorFlow", keywords: ["tensorflow", "keras", "cnn"], track: "aiml" },
  { label: "Computer Vision", keywords: ["computer vision", "opencv", "vision", "image classification", "defect", "segmentation"], track: "aiml" },
  { label: "NLP / Transformers", keywords: ["nlp", "natural language", "bert", "gpt", "bart", "transformers", "hugging face", "spacy", "nltk"], track: "aiml" },
  { label: "LLMs / Agentic AI", keywords: ["llm", "llms", "agentic", "ai agents", "langgraph", "langchain", "crewai", "autogen", "rag", "gemini", "openai", "genai", "generative ai"], track: "aiml" },
  { label: "scikit-learn / ML", keywords: ["scikit-learn", "sklearn", "machine learning", "ml", "deep learning", "pandas", "numpy"], track: "aiml" },
  { label: "FastAPI / Flask / Streamlit", keywords: ["fastapi", "flask", "streamlit", "rest api", "api", "uvicorn"], track: "both" },
  { label: "React / Next.js / Tailwind", keywords: ["react", "next.js", "nextjs", "tailwind", "vite", "frontend", "full-stack", "fullstack", "full stack"], track: "both" },
  { label: "Supabase / MongoDB", keywords: ["supabase", "mongodb", "database"], track: "both" },
  { label: "AWS / Docker / Kubernetes", keywords: ["aws", "docker", "kubernetes", "ci/cd", "github actions", "cloud", "oci"], track: "both" },
  { label: "Git / DSA / Systems", keywords: ["git", "github", "dsa", "data structures", "algorithms", "oop", "operating systems", "system design", "mqtt", "kqueue"], track: "both" },
];

const BONUS_SIGNALS = [
  "ros",
  "ros2",
  "gazebo",
  "mujoco",
  "plc",
  "scada",
  "slam",
  "cuda",
  "terraform",
  "graphql",
  "redis",
  "kafka",
  "airflow",
  "tableau",
  "rust",
];

const PRESET_JDS = [
  {
    id: "robotics",
    label: "Robotics & Automation",
    text: "Hiring a Robotics & Automation Engineer with Python, C++, inverse kinematics, motion planning, Dijkstra path planning, collision checking, simulation (Three.js or Gazebo), and experience with RPA, Automation Anywhere, webhooks, and fault-recovery systems.",
  },
  {
    id: "rpa",
    label: "RPA / Workflow Auto",
    text: "Looking for an Automation Developer experienced in Automation Anywhere, UiPath, Make.com, n8n, REST APIs, custom webhooks, Human-in-the-Loop (HITL) approvals, deduplication, retry handling, Python scripting, and Gemini / LLM workflow integration.",
  },
  {
    id: "aiml",
    label: "AI / ML Engineer",
    text: "Seeking an AI/ML Engineer skilled in Python, PyTorch, TensorFlow, Computer Vision, NLP, Transformers (BERT/GPT), Hugging Face, LLMs, Agentic AI (LangGraph, CrewAI, RAG), FastAPI, Docker, AWS, and end-to-end model deployment.",
  },
  {
    id: "fullstack",
    label: "Full-Stack / SWE",
    text: "Software Engineer role requiring TypeScript, React, Next.js, Node.js, FastAPI, Python, Java, C++, SQL, Supabase, REST APIs, Docker, CI/CD, GitHub Actions, System Design, and strong DSA fundamentals.",
  },
];

interface MatchResult {
  score: number;
  matched: SkillSignal[];
  bonusMissing: string[];
  recommendedCv: "robotics" | "aiml";
  projects: string[];
  certs: string[];
}

function analyzeJobDescription(jdText: string): MatchResult {
  const normalized = jdText.toLowerCase();
  const matched: SkillSignal[] = [];
  let roboticsHits = 0;
  let aimlHits = 0;

  for (const skill of PROFILE_SKILLS) {
    const hit = skill.keywords.some((kw) => {
      if (kw.length <= 3) {
        const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`).test(normalized);
      }
      return normalized.includes(kw);
    });
    if (hit) {
      matched.push(skill);
      if (skill.track === "robotics") roboticsHits += 1;
      if (skill.track === "aiml") aimlHits += 1;
    }
  }

  const bonusMissing = BONUS_SIGNALS.filter((kw) => {
    const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`).test(normalized);
  });

  const denom = matched.length + bonusMissing.length;
  const score =
    denom === 0 ? 0 : Math.min(98, Math.round((matched.length / denom) * 100));

  const recommendedCv: "robotics" | "aiml" =
    roboticsHits > aimlHits ? "robotics" : "aiml";

  const projects: string[] = [];
  if (
    matched.some((s) =>
      ["Inverse Kinematics", "Motion Planning", "Three.js / Simulation", "C++"].includes(
        s.label
      )
    )
  ) {
    projects.push("Project Atlas — 6-Axis Robot Controller");
  }
  if (
    matched.some((s) =>
      [
        "Automation Anywhere",
        "UiPath",
        "RPA",
        "Make.com / n8n",
        "HITL Workflows",
      ].includes(s.label)
    )
  ) {
    projects.push("LinkedIn AI Automation Engine (HITL)");
  }
  if (matched.some((s) => ["PyTorch", "Computer Vision"].includes(s.label))) {
    projects.push("Wood Knot & Decay Defect Detection");
  }
  if (
    matched.some((s) =>
      ["LLMs / Agentic AI", "React / Next.js / Tailwind", "Supabase / MongoDB"].includes(
        s.label
      )
    )
  ) {
    projects.push("Crackly — AI Interview Platform");
  }
  if (
    matched.some((s) =>
      ["NLP / Transformers", "FastAPI / Flask / Streamlit"].includes(s.label)
    )
  ) {
    projects.push("News Article Summarizer (BART)");
  }
  if (
    matched.some((s) => ["Java", "SQL", "Git / DSA / Systems"].includes(s.label))
  ) {
    projects.push("Sol MQTT Broker (C++) & Smart Delivery (Java)");
  }
  if (projects.length === 0) {
    projects.push("Project Atlas", "Crackly — AI Interview Platform");
  }

  const certs: string[] = [];
  if (recommendedCv === "robotics") {
    certs.push("Automation Anywhere — Certified Essentials Automation Professional");
    certs.push("Oracle — Agentic AI Foundations Associate");
  } else {
    certs.push("IBM · Coursera — Building AI Agents & Agentic Workflows");
    certs.push("Oracle — OCI 2025 AI Foundations Associate");
  }
  certs.push("IBM · Coursera — Intro to Software Engineering");

  return {
    score,
    matched,
    bonusMissing,
    recommendedCv,
    projects: projects.slice(0, 4),
    certs,
  };
}

// ─── Component ─────────────────────────────────────────────

const AutomationLabSection = () => {
  const [jdInput, setJdInput] = useState(PRESET_JDS[0].text);
  const [matchResult, setMatchResult] = useState<MatchResult>(() =>
    analyzeJobDescription(PRESET_JDS[0].text)
  );

  const handlePresetClick = (text: string) => {
    setJdInput(text);
    setMatchResult(analyzeJobDescription(text));
  };

  const handleAnalyze = () => {
    setMatchResult(analyzeJobDescription(jdInput));
  };

  return (
    <section id="jd-matcher" className="py-12 px-6 scroll-mt-12">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-5"
        >
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <span className="text-primary">●</span>
            <span>JD Auto-Match</span>
            <ScanSearch size={20} className="text-primary ml-1" />
          </h2>
          <p className="text-xs text-muted-foreground mt-1">
            Paste any Job Description to match against my verified skills, projects, and resumes.
          </p>
        </motion.div>

        <div className="glass rounded-2xl p-4 sm:p-5 shadow-lg space-y-4">
          {/* Presets */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-mono text-muted-foreground mr-1">
              Try preset:
            </span>
            {PRESET_JDS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handlePresetClick(preset.text)}
                className="px-2.5 py-1 rounded-full border border-border bg-secondary/40 hover:border-primary/40 hover:text-primary text-[11px] text-muted-foreground transition-colors"
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* JD Textarea */}
          <div className="space-y-2">
            <textarea
              value={jdInput}
              onChange={(e) => setJdInput(e.target.value)}
              rows={3}
              placeholder="Paste a Job Description here to match against Sai's skills, projects, and resumes..."
              aria-label="Job Description input"
              className="w-full px-3 py-2.5 rounded-xl bg-secondary/50 border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary resize-none leading-relaxed"
            />
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleAnalyze}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:opacity-90 transition-opacity"
              >
                <Send size={12} />
                <span>Analyze Fit</span>
              </button>
            </div>
          </div>

          {/* Match Results */}
          <div className="rounded-xl border border-primary/30 bg-primary/5 p-4 space-y-3.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                  Profile Match Score
                </p>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-3xl font-bold font-mono text-primary">
                    {matchResult.score}%
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {matchResult.matched.length} skill groups matched
                  </span>
                </div>
              </div>

              <a
                href={
                  matchResult.recommendedCv === "robotics"
                    ? "/cv-robotics.pdf"
                    : "/cv-aiml.pdf"
                }
                download={
                  matchResult.recommendedCv === "robotics"
                    ? "Naga_Venkata_Sai_Resume_Robotics.pdf"
                    : "Naga_Venkata_Sai_Resume_AIML.pdf"
                }
                className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border border-primary/40 bg-card/80 hover:bg-primary/15 text-xs font-semibold text-primary transition-colors shrink-0"
              >
                <Download size={13} />
                <span>
                  Best CV:{" "}
                  {matchResult.recommendedCv === "robotics"
                    ? "Robotics"
                    : "AI / ML"}
                </span>
              </a>
            </div>

            {/* Progress bar */}
            <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${matchResult.score}%` }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="h-full rounded-full bg-primary"
              />
            </div>

            {/* Matched Skills */}
            <div>
              <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                Matched Verified Skills
              </p>
              <div className="flex flex-wrap gap-1.5">
                {matchResult.matched.length > 0 ? (
                  matchResult.matched.map((s) => (
                    <span
                      key={s.label}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-primary/35 bg-primary/10 text-[11px] text-primary"
                    >
                      <Check size={10} />
                      {s.label}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-muted-foreground">
                    No keywords recognized yet — paste a fuller JD above.
                  </span>
                )}
              </div>
            </div>

            {/* Relevant Projects & Certs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-border/60">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5 flex items-center gap-1">
                  <FolderGit2 size={11} className="text-primary" />
                  <span>Relevant Projects</span>
                </p>
                <ul className="space-y-1">
                  {matchResult.projects.map((p) => (
                    <li key={p} className="text-[11px] text-foreground/90 leading-snug">
                      • {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5 flex items-center gap-1">
                  <Award size={11} className="text-primary" />
                  <span>Relevant Certs</span>
                </p>
                <ul className="space-y-1">
                  {matchResult.certs.map((c) => (
                    <li key={c} className="text-[11px] text-foreground/90 leading-snug">
                      • {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {matchResult.bonusMissing.length > 0 && (
              <p className="text-[11px] text-muted-foreground pt-1 border-t border-border/50">
                <span className="font-mono text-amber-400">Growth keywords in JD:</span>{" "}
                {matchResult.bonusMissing.join(", ")} (not yet listed on portfolio)
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AutomationLabSection;
