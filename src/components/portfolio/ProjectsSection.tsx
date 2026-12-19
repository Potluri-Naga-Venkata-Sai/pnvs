import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  ExternalLink,
  Linkedin,
  Code,
  Database,
  Cpu,
  Network,
  Brain,
  LineChart,
  Bot,
  Globe,
  Terminal,
  Workflow,
  Shield,
  Layers,
  Mic,
  Box,
  ChevronDown,
  Maximize2,
  Play,
} from "lucide-react";
import { SiDiscord } from "./icons/SiDiscord";
import FullScreenSectionView from "./FullScreenSectionView";
import { PORTFOLIO_ACTION_EVENT, type PortfolioAction } from "./portfolioControl";
import { PROJECT_PIPELINES, type ProjectPipelineConfig } from "./projectPipelines";
import ProjectPipelineModal from "./ProjectPipelineModal";

type Project = {
  name: string;
  icon: string;
  description: string;
  impact: string;
  links: { linkedin?: string; github?: string; demo?: string; discord?: string };
  metrics?: { icon: React.ElementType; label: string }[];
};

type ProjectCategory = {
  id: string;
  title: string;
  shortLabel: string;
  subtitle: string;
  icon: React.ElementType;
  projects: Project[];
};

const projectCategories: ProjectCategory[] = [
  {
    id: "robotics-projects",
    title: "Robotics & Automation Projects",
    shortLabel: "Robotics",
    subtitle: "Autonomous robotic control, simulation, and AI-powered workflow automation.",
    icon: Bot,
    projects: [
      {
        name: "Project Atlas — Autonomous 6-Axis Robot Controller",
        icon: "🤖",
        description:
          "Engineered a fault-resilient Python mission controller for the ATLAS-6R 6-axis industrial robot arm featuring inverse kinematics, swept-collision checking, and dynamic 3D waypoint routing.",
        impact:
          "Uses a deterministic 3D waypoint graph with Dijkstra's shortest-path planning, bounded sensor noise compensation, and automated gripper-slip recovery.",
        links: {
          github: "https://github.com/Potluri-Naga-Venkata-Sai/Naga_Venkata_Sai-s_Project_Atlas",
        },
        metrics: [
          { icon: Code, label: "Python & JavaScript" },
          { icon: Cpu, label: "IK & Dijkstra Planning" },
          { icon: Box, label: "Three.js 3D Sim" },
        ],
      },
      {
        name: "LinkedIn AI Automation Engine",
        icon: "⚙️",
        description:
          "Built an automated end-to-end LinkedIn content pipeline on Make.com that curates daily industry news, ranks sources with Google Gemini, drafts posts, and routes them through email approval.",
        impact:
          "Implements Human-in-the-Loop (HITL) webhook approval and Data Store deduplication to enable safe one-click publishing with zero accidental double posts.",
        links: {
          github: "https://github.com/Potluri-Naga-Venkata-Sai/LinkedIn-AI-Automation",
        },
        metrics: [
          { icon: Workflow, label: "Make.com" },
          { icon: Brain, label: "Gemini & NewsAPI" },
          { icon: Network, label: "HITL Webhooks" },
        ],
      },
    ],
  },
  {
    id: "ai-ml-projects",
    title: "AI / ML Projects",
    shortLabel: "AI / ML",
    subtitle: "Deep learning, computer vision, NLP, and predictive analytics applications.",
    icon: Brain,
    projects: [
      {
        name: "News Article Summarizer",
        icon: "📰",
        description:
          "Developed an NLP-based application that extracts news articles from URLs and generates concise summaries using transformer models.",
        impact:
          "Improved summarization accuracy and coherence using preprocessing, text chunking and abstraction techniques.",
        links: {
          github: "https://github.com/Potluri-Naga-Venkata-Sai/News_Article_Summarizer",
          demo: "https://news-article-summarizer-gd37.onrender.com",
        },
        metrics: [
          { icon: Code, label: "Python & Streamlit" },
          { icon: Brain, label: "Hugging Face" },
          { icon: Database, label: "BeautifulSoup" },
        ],
      },
      {
        name: "Mood-Based Telugu Songs Recommendation",
        icon: "🎵",
        description:
          "Developed a Mood-Based Telugu Songs Suggestion System that recommends songs according to user emotions and preferences.",
        impact:
          "Implemented mood classification using Machine Learning to improve personalized music suggestions via an interactive UI.",
        links: {
          github: "https://github.com/Potluri-Naga-Venkata-Sai/Mood-based-Telugu-Songs-Suggestion",
          demo: "http://mood-based-telugu-songs-suggestion-fdawohzkelrctwjjbk8xkz.streamlit.app/",
        },
        metrics: [
          { icon: Code, label: "Python & Pandas" },
          { icon: Brain, label: "Machine Learning" },
          { icon: Database, label: "Streamlit" },
        ],
      },
      {
        name: "Climate Risk Dashboard",
        icon: "🌍",
        description:
          "Built an interactive climate risk dashboard to analyze temperature anomalies, CO₂ trends and extreme weather indicators.",
        impact:
          "Implemented machine learning based forecasting and interactive visualizations to support data-driven environmental insights.",
        links: {
          github: "https://github.com/Potluri-Naga-Venkata-Sai/Climate_Risk_Dashboard_Project",
        },
        metrics: [
          { icon: Code, label: "Python" },
          { icon: LineChart, label: "Data Visualization" },
          { icon: Brain, label: "Forecasting" },
        ],
      },
      {
        name: "AI Plant Health Detection",
        icon: "🌱",
        description:
          "Developed an AI system that detects plant diseases using computer vision and deep learning to analyze plant leaf images.",
        impact:
          "Predicts disease categories to help farmers detect crop health issues early using scalable CNN models.",
        links: {
          github: "https://github.com/Potluri-Naga-Venkata-Sai/AI-driven-Plant-health-detection",
        },
        metrics: [
          { icon: Code, label: "TensorFlow" },
          { icon: Brain, label: "CNN & OpenCV" },
          { icon: Database, label: "Deep Learning" },
        ],
      },
      {
        name: "Wood Knot & Decay Defect Detection System",
        icon: "🪵",
        description:
          "Built an automated lumber inspection web app powered by a trained MobileNetV3-Large PyTorch model and FastAPI backend to classify five industrial timber surface defects in real time.",
        impact:
          "Delivers severity grading recommendations, confidence gauges, and Chart.js class probability charts across sound knots, dead knots, cracks, pin holes, and rot/decay.",
        links: {
          github: "https://github.com/Potluri-Naga-Venkata-Sai/wood_knot_defect_detection_system",
        },
        metrics: [
          { icon: Brain, label: "PyTorch & MobileNetV3" },
          { icon: Code, label: "FastAPI & Uvicorn" },
          { icon: LineChart, label: "Chart.js" },
        ],
      },
    ],
  },
  {
    id: "web-projects",
    title: "Web / Full Stack Projects",
    shortLabel: "Web / Full Stack",
    subtitle: "End-to-end web platforms and responsive frontend experiences.",
    icon: Globe,
    projects: [
      {
        name: "Crackly — AI Interview Preparation Platform",
        icon: "🚀",
        description:
          "Full-stack AI interview preparation platform featuring voice-to-voice mock interviews, resume parsing, 10+ assessment modules (DSA, SQL, System Design), and a curated job board.",
        impact:
          "Integrates Next.js, FastAPI, Supabase auth/sync, OpenAI GPT-4o, Gemini, Whisper, and PlayHT for persistent cross-device progress tracking and automated evaluation.",
        links: {
          github: "https://github.com/Potluri-Naga-Venkata-Sai/Crackly",
          demo: "https://crackly-woad.vercel.app",
        },
        metrics: [
          { icon: Code, label: "Next.js & TypeScript" },
          { icon: Database, label: "FastAPI & Supabase" },
          { icon: Mic, label: "OpenAI & Whisper" },
        ],
      },
      {
        name: "Fieldnote — Product Home Page",
        icon: "🎙️",
        description:
          "Built a responsive dark/light themed landing page for Fieldnote, a local-first audio-to-insight research tool, using React 19, TypeScript, Vite, and Tailwind CSS v4.",
        impact:
          "Features custom CSS variable theming, a glassmorphic floating dock, CSS grid backgrounds, pure CSS glowing radial orbs, and an interactive demo preview.",
        links: {
          github: "https://github.com/Potluri-Naga-Venkata-Sai/AcdyOn-Frontend-Assessment",
          demo: "https://acdy-on-frontend-assessment.vercel.app",
        },
        metrics: [
          { icon: Code, label: "React 19 & TypeScript" },
          { icon: Layers, label: "Vite & Tailwind v4" },
          { icon: Globe, label: "Responsive UI" },
        ],
      },
    ],
  },
  {
    id: "language-projects",
    title: "Language-Based Projects (C++ / Java / Python)",
    shortLabel: "C++ / Java / Python",
    subtitle: "Systems programming, backend architecture, data engineering, and NLP tooling.",
    icon: Terminal,
    projects: [
      {
        name: "Smart Delivery System",
        icon: "🚚",
        description:
          "Java enterprise logistics and delivery management system structured with a Model-DAO-Service architecture to manage packages, warehouses, routes, couriers, and dynamic pricing.",
        impact:
          "Implements Dijkstra's shortest-path routing, LRU caching, JDBC connection pooling, multithreaded task execution, and role-based authentication backed by MySQL and Maven.",
        links: {
          github: "https://github.com/Potluri-Naga-Venkata-Sai/Smart_Delivery_System",
        },
        metrics: [
          { icon: Code, label: "Java 8+ & Maven" },
          { icon: Database, label: "MySQL (JDBC)" },
          { icon: Cpu, label: "Dijkstra & LRU Cache" },
        ],
      },
      {
        name: "Sol — C++ MQTT Broker",
        icon: "📡",
        description:
          "Lightweight, non-blocking MQTT v3.1.1 IoT message broker built from scratch in C++ with a macOS kqueue event loop and an asynchronous client state machine.",
        impact:
          "Handles TCP packet fragmentation, binary MQTT serialization, and hierarchical topic routing with '+' and '#' wildcards via a custom Trie (tested with Mosquitto).",
        links: {
          github: "https://github.com/Potluri-Naga-Venkata-Sai/MQTT-Broker",
        },
        metrics: [
          { icon: Code, label: "C++ & CMake" },
          { icon: Network, label: "kqueue Event Loop" },
          { icon: Layers, label: "Trie Wildcard Routing" },
        ],
      },
      {
        name: "End-to-End Supply Chain Analytics",
        icon: "📊",
        description:
          "Enterprise supply chain BI and analytics platform built on a normalized 3NF relational schema (96,069+ records across 10 tables), automated Python ETL pipelines, and 30 analytical SQL queries.",
        impact:
          "Supports ABC Pareto classification, dead-stock recovery, supplier scorecards, and OTIF tracking through an interactive Chart.js dashboard, DuckDB/SQL Server, and Power BI DAX model.",
        links: {
          github: "https://github.com/Potluri-Naga-Venkata-Sai/End-to-End-Supply-Chain-Analytics",
        },
        metrics: [
          { icon: Code, label: "Python ETL & DuckDB" },
          { icon: Database, label: "T-SQL (30 Queries)" },
          { icon: LineChart, label: "Power BI & Chart.js" },
        ],
      },
      {
        name: "PII Redaction Tool",
        icon: "🛡️",
        description:
          "Automated Python PII detection and anonymization pipeline for complex financial DOCX documents (such as Red Herring Prospectuses), preserving layout, paragraphs, and embedded tables.",
        impact:
          "Combines Microsoft Presidio, spaCy NER, custom regex recognizers (PAN, Aadhaar, CIN), and Faker (en_IN) synthetic substitution—achieving 75.0% precision on ground-truth evaluation.",
        links: {
          github: "https://github.com/Potluri-Naga-Venkata-Sai/pii-redaction-tool",
        },
        metrics: [
          { icon: Code, label: "Python & python-docx" },
          { icon: Shield, label: "Presidio & spaCy" },
          { icon: Database, label: "Faker (en_IN)" },
        ],
      },
    ],
  },
];

const ProjectCard = ({
  project,
  index,
  onRunPipeline,
}: {
  project: Project;
  index: number;
  onRunPipeline: (projectName: string) => void;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.25, delay: index * 0.04 }}
    className="border-b border-border pb-6 last:border-b-0 last:pb-0"
  >
    {/* Header */}
    <div className="flex items-start justify-between gap-3 mb-2">
      <div className="flex items-center gap-2.5">
        {project.icon.startsWith("/") || project.icon.startsWith("data:") || project.icon.includes(".svg") ? (
          <img src={project.icon} alt={project.name} className="w-5 h-5 shrink-0" />
        ) : (
          <span className="text-xl shrink-0">{project.icon}</span>
        )}
        <h4 className="text-lg font-bold leading-snug">{project.name}</h4>
      </div>
      <div className="flex gap-1.5 shrink-0">
        {project.links.linkedin && (
          <a
            href={project.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} LinkedIn`}
            className="p-1.5 rounded-md text-muted-foreground hover:text-foreground transition-colors"
          >
            <Linkedin size={16} />
          </a>
        )}
        {project.links.github && (
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} GitHub`}
            className="p-1.5 rounded-md text-muted-foreground hover:text-foreground transition-colors"
          >
            <Github size={16} />
          </a>
        )}
        {project.links.demo && (
          <a
            href={project.links.demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} Live Demo`}
            className="p-1.5 rounded-md text-muted-foreground hover:text-foreground transition-colors"
          >
            <ExternalLink size={16} />
          </a>
        )}
        {project.links.discord && (
          <a
            href={project.links.discord}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} Discord`}
            className="p-1.5 rounded-md text-muted-foreground hover:text-foreground transition-colors"
          >
            <SiDiscord size={16} />
          </a>
        )}
      </div>
    </div>

    {/* Description */}
    <p className="text-sm text-muted-foreground mb-2 leading-relaxed">{project.description}</p>

    {/* Metrics */}
    {project.metrics && project.metrics.length > 0 && (
      <div className="flex flex-wrap gap-3 mb-2">
        {project.metrics.map((m) => (
          <span key={m.label} className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <m.icon size={12} className="text-primary" />
            {m.label}
          </span>
        ))}
      </div>
    )}

    {/* Impact & Run Pipeline */}
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5">
      <p className="text-xs text-muted-foreground/70 leading-relaxed">{project.impact}</p>
      {PROJECT_PIPELINES[project.name] && (
        <button
          type="button"
          onClick={() => onRunPipeline(project.name)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-primary/35 bg-primary/10 hover:bg-primary/20 text-[11px] font-mono font-medium text-primary transition-colors shrink-0 self-start sm:self-end"
        >
          <Play size={11} />
          <span>Run Pipeline</span>
        </button>
      )}
    </div>
  </motion.div>
);

const totalProjectsCount = projectCategories.reduce(
  (sum, category) => sum + category.projects.length,
  0
);

const ProjectsSection = () => {
  const [openCategoryId, setOpenCategoryId] = useState<string | null>(null);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [activePipeline, setActivePipeline] = useState<ProjectPipelineConfig | null>(null);

  const handleRunPipeline = (projectName: string) => {
    const pipeline = PROJECT_PIPELINES[projectName];
    if (pipeline) setActivePipeline(pipeline);
  };

  const toggleCategory = (id: string) => {
    setOpenCategoryId((prev) => (prev === id ? null : id));
  };

  const openFullScreenView = (filter: string = "all") => {
    setActiveFilter(filter);
    setIsFullScreen(true);
  };

  useEffect(() => {
    const handler = (event: Event) => {
      const action = (event as CustomEvent<PortfolioAction>).detail;
      if (!action) return;
      if (action.projectCategory) {
        setOpenCategoryId(action.projectCategory);
      }
      if (action.openProjectsFullScreen) {
        setActiveFilter(action.projectCategory ?? "all");
        setIsFullScreen(true);
      }
    };
    window.addEventListener(PORTFOLIO_ACTION_EVENT, handler);
    return () => window.removeEventListener(PORTFOLIO_ACTION_EVENT, handler);
  }, []);

  const filteredCategories =
    activeFilter === "all"
      ? projectCategories
      : projectCategories.filter((category) => category.id === activeFilter);

  return (
    <section id="projects" className="py-12 px-6">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between gap-3 mb-2"
        >
          <button
            type="button"
            onClick={() => openFullScreenView("all")}
            className="text-left group focus:outline-none"
          >
            <h2 className="text-2xl font-bold group-hover:text-primary transition-colors">
              <span className="text-primary mr-2">●</span> Projects
            </h2>
          </button>
          <button
            type="button"
            onClick={() => openFullScreenView("all")}
            aria-label="Open Projects in full screen"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border bg-secondary/40 hover:border-primary/40 hover:text-primary text-xs font-mono text-muted-foreground transition-colors shrink-0"
          >
            <Maximize2 size={12} />
            <span>Full View</span>
          </button>
        </motion.div>
        <p className="text-xs text-muted-foreground mb-6">
          Click a category heading to expand, or open <span className="text-foreground/90">Projects</span> in full screen.
        </p>

        <div className="flex flex-col gap-3">
          {projectCategories.map((category) => {
            const isOpen = openCategoryId === category.id;
            return (
              <div
                key={category.id}
                id={category.id}
                className={`scroll-mt-20 rounded-xl border transition-colors ${
                  isOpen
                    ? "border-primary/40 bg-secondary/40"
                    : "border-border bg-secondary/20 hover:border-primary/30"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleCategory(category.id)}
                  aria-expanded={isOpen}
                  aria-controls={`${category.id}-panel`}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                >
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg font-bold flex items-center gap-2.5">
                      <category.icon size={18} className="text-primary shrink-0" />
                      <span>{category.title}</span>
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      {category.subtitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="px-2 py-0.5 text-[11px] font-mono rounded-full border border-primary/30 bg-primary/10 text-primary">
                      {category.projects.length}{" "}
                      {category.projects.length === 1 ? "project" : "projects"}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`text-muted-foreground transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-primary" : ""
                      }`}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`${category.id}-panel`}
                      role="region"
                      aria-label={category.title}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pt-4 pb-6 border-t border-border/70 flex flex-col gap-6">
                        {category.projects.map((project, i) => (
                          <ProjectCard
                            key={project.name}
                            project={project}
                            index={i}
                            onRunPipeline={handleRunPipeline}
                          />
                        ))}
                        <div className="pt-2 flex justify-end">
                          <button
                            type="button"
                            onClick={() => openFullScreenView(category.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-card/60 hover:border-primary/40 hover:text-primary text-xs font-mono text-muted-foreground transition-colors"
                          >
                            <Maximize2 size={12} />
                            <span>View {category.shortLabel} in full screen</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full Screen Projects View */}
      <FullScreenSectionView
        isOpen={isFullScreen}
        onClose={() => setIsFullScreen(false)}
        title="Projects"
        subtitle="Robotics, AI/ML, Web / Full Stack, and systems engineering work."
        count={totalProjectsCount}
      >
        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            type="button"
            onClick={() => setActiveFilter("all")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-medium transition-colors ${
              activeFilter === "all"
                ? "border-primary/50 bg-primary/15 text-primary"
                : "border-border bg-card/60 text-muted-foreground hover:text-foreground hover:border-primary/30"
            }`}
          >
            All ({totalProjectsCount})
          </button>
          {projectCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveFilter(category.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-medium transition-colors ${
                activeFilter === category.id
                  ? "border-primary/50 bg-primary/15 text-primary"
                  : "border-border bg-card/60 text-muted-foreground hover:text-foreground hover:border-primary/30"
              }`}
            >
              <category.icon size={13} className="text-primary" />
              <span>{category.shortLabel}</span>
              <span className="opacity-70">({category.projects.length})</span>
            </button>
          ))}
        </div>

        {/* Categorized Responsive Grid */}
        <div className="flex flex-col gap-10">
          {filteredCategories.map((category) => (
            <div key={category.id}>
              <div className="mb-4 pb-3 border-b border-primary/30 flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-xl font-bold flex items-center gap-2.5">
                    <category.icon size={20} className="text-primary" />
                    {category.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">{category.subtitle}</p>
                </div>
                <span className="px-2.5 py-0.5 text-xs font-mono rounded-full border border-primary/30 bg-primary/10 text-primary shrink-0">
                  {category.projects.length}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {category.projects.map((project, i) => (
                  <motion.div
                    key={project.name}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, delay: i * 0.04 }}
                    className="rounded-xl border border-border bg-card/75 hover:border-primary/40 p-5 flex flex-col justify-between transition-colors"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-2.5">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="text-xl shrink-0">{project.icon}</span>
                          <h4 className="text-base font-bold leading-snug">{project.name}</h4>
                        </div>
                        <div className="flex gap-1 shrink-0">
                          {project.links.linkedin && (
                            <a
                              href={project.links.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.name} LinkedIn`}
                              className="p-1.5 rounded-md text-muted-foreground hover:text-primary transition-colors"
                            >
                              <Linkedin size={16} />
                            </a>
                          )}
                          {project.links.github && (
                            <a
                              href={project.links.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.name} GitHub`}
                              className="p-1.5 rounded-md text-muted-foreground hover:text-primary transition-colors"
                            >
                              <Github size={16} />
                            </a>
                          )}
                          {project.links.demo && (
                            <a
                              href={project.links.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.name} Live Demo`}
                              className="p-1.5 rounded-md text-muted-foreground hover:text-primary transition-colors"
                            >
                              <ExternalLink size={16} />
                            </a>
                          )}
                          {project.links.discord && (
                            <a
                              href={project.links.discord}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.name} Discord`}
                              className="p-1.5 rounded-md text-muted-foreground hover:text-primary transition-colors"
                            >
                              <SiDiscord size={16} />
                            </a>
                          )}
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                        {project.description}
                      </p>
                      <p className="text-xs text-muted-foreground/75 leading-relaxed mb-4">
                        {project.impact}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-border/60">
                      <div className="flex flex-wrap gap-1.5">
                        {project.metrics?.map((m) => (
                          <span
                            key={m.label}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-secondary text-[11px] text-secondary-foreground"
                          >
                            <m.icon size={11} className="text-primary" />
                            {m.label}
                          </span>
                        ))}
                      </div>
                      {PROJECT_PIPELINES[project.name] && (
                        <button
                          type="button"
                          onClick={() => handleRunPipeline(project.name)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-primary/35 bg-primary/10 hover:bg-primary/20 text-[11px] font-mono font-medium text-primary transition-colors shrink-0"
                        >
                          <Play size={11} />
                          <span>Run Pipeline</span>
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </FullScreenSectionView>

      {/* Interactive Per-Project Workflow Pipeline Modal */}
      <ProjectPipelineModal
        config={activePipeline}
        onClose={() => setActivePipeline(null)}
      />
    </section>
  );
};

export default ProjectsSection;
