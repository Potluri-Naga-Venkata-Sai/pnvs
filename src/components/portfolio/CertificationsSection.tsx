import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  CheckCircle,
  BookOpen,
  GraduationCap,
  Sparkles,
  Bot,
  Cloud,
  Code,
  Workflow,
  Pause,
  Play,
  Maximize2,
  ExternalLink,
} from "lucide-react";
import FullScreenSectionView from "./FullScreenSectionView";
import { PORTFOLIO_ACTION_EVENT, type PortfolioAction } from "./portfolioControl";

const certifications = [
  {
    id: 1,
    title: "Building AI Agents and Agentic Workflows",
    issuer: "IBM · Coursera",
    description:
      "3-course IBM specialization covering AI agents, Agentic RAG, multi-agent orchestration, and autonomous workflows using LangChain, LangGraph, CrewAI, AutoGen (AG2), and BeeAI.",
    link: "https://drive.google.com/file/d/1SqaWfPuD3Bw5R48P8_-K2Skl1Jjrb3Qp/view?usp=sharing",
    skills: ["LangGraph", "LangChain", "CrewAI", "AutoGen", "Agentic RAG"],
    gradient: "from-blue-500 to-indigo-600",
    icon: Workflow,
    year: "2026",
  },
  {
    id: 2,
    title: "Agentic AI Certified Foundations Associate",
    issuer: "Oracle University",
    description:
      "Oracle Certified Foundations Associate recognizing foundational proficiency in Agentic AI concepts. Credential ID: 103458040AAI26OFA (valid until Sep 2028).",
    link: "https://drive.google.com/file/d/1d2TAu_BVt6SATu3ShhjfceToO6fykh07/view?usp=sharing",
    skills: ["Agentic AI", "Oracle", "AI Foundations"],
    gradient: "from-red-500 to-orange-600",
    icon: Bot,
    year: "2026",
  },
  {
    id: 3,
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle University",
    description:
      "Oracle Certified Foundations Associate validating AI, machine learning, and OCI AI service fundamentals. Credential ID: 103458040OCI25AICFA.",
    link: "https://drive.google.com/file/d/1MHGU4JMYnbqiyULbS_DImp3ufdGIhaUK/view?usp=sharing",
    skills: ["OCI", "Cloud AI", "Machine Learning", "Oracle"],
    gradient: "from-rose-500 to-red-600",
    icon: Cloud,
    year: "2026",
  },
  {
    id: 4,
    title: "Introduction to Software Engineering",
    issuer: "IBM · Coursera",
    description:
      "Online course authorized by IBM and offered through Coursera covering core software engineering principles and practices. Verify ID: DIW247M1WYOK.",
    link: "https://drive.google.com/file/d/1nxSF2smQH3Mcb1doPM4hVwefF4N0ucT-/view?usp=sharing",
    skills: ["Software Engineering", "SDLC", "IBM", "Coursera"],
    gradient: "from-sky-500 to-blue-600",
    icon: Code,
    year: "2026",
  },
  {
    id: 5,
    title: "Certified Essentials Automation Professional",
    issuer: "Automation Anywhere",
    description:
      "Essentials Developer Certification in robotic process automation (RPA) and enterprise automation workflows. Credential ID: AAESSE2024A360 - 167790946 (expires Nov 2027).",
    link: "https://drive.google.com/file/d/1_hYuKTydX3W_oybcryevggFZ9rgeCFbN/view?usp=sharing",
    skills: ["RPA", "Automation Anywhere", "Bot Development"],
    gradient: "from-amber-500 to-orange-600",
    icon: Award,
    year: "2025",
  },
  {
    id: 6,
    title: "AI-Powered NLP",
    issuer: "Algo Tutor Academy",
    description: "Advanced Natural Language Processing including transformers, BERT and GPT.",
    link: "https://drive.google.com/file/d/1V1HVTE3zrIMYQIKZXIZdO76EbUbc242a/view",
    skills: ["NLP", "Transformers", "BERT", "GPT"],
    gradient: "from-cyan-500 to-blue-600",
    icon: Sparkles,
    year: "2025",
  },
  {
    id: 7,
    title: "Advanced Data Science & Generative AI",
    issuer: "Algo Tutor Academy",
    description: "Training in data science and generative AI including LLMs.",
    link: "https://drive.google.com/file/d/1otyST5U66PkFttnxZDMoGQ7wi-T4U4wu/view",
    skills: ["Data Science", "GenAI", "LLMs", "ML"],
    gradient: "from-purple-500 to-pink-600",
    icon: GraduationCap,
    year: "2025",
  },
  {
    id: 8,
    title: "SQL (Basic)",
    issuer: "HackerRank",
    description: "Foundational SQL including queries, joins and aggregations.",
    link: "https://www.hackerrank.com/certificates/4621d25512c0",
    skills: ["SQL", "Queries", "Joins", "Database"],
    gradient: "from-emerald-500 to-teal-600",
    icon: Award,
    year: "2024",
  },
  {
    id: 9,
    title: "Mastering in C: Basic to Beyond",
    issuer: "CSE Pathsha",
    description: "Complete C programming including pointers and memory management.",
    link: "https://drive.google.com/file/d/17ycX1pjFxjqAMOJ-VjUvlFGSiyQP9h4u/view",
    skills: ["C", "Pointers", "Memory", "DSA"],
    gradient: "from-orange-500 to-red-600",
    icon: BookOpen,
    year: "2024",
  },
  {
    id: 10,
    title: "Introduction to Python",
    issuer: "Programming Course",
    description: "Python fundamentals including data structures and OOP.",
    link: "https://drive.google.com/file/d/1zaF6bS78tecpmGl7vj-j4YwLOfECXofy/view",
    skills: ["Python", "OOP", "Data Structures"],
    gradient: "from-yellow-500 to-amber-600",
    icon: Award,
    year: "2024",
  },
  {
    id: 11,
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    description: "Modern responsive design using HTML, CSS, Flexbox and Grid.",
    link: "https://www.freecodecamp.org/certification/nagavenkatasaipotluri/responsive-web-design",
    skills: ["HTML5", "CSS3", "Flexbox", "Grid"],
    gradient: "from-indigo-500 to-violet-600",
    icon: CheckCircle,
    year: "2024",
  },
];

type Certification = (typeof certifications)[number];

const CertificateCard = ({
  cert,
  isDuplicate = false,
  onSelect,
}: {
  cert: Certification;
  isDuplicate?: boolean;
  onSelect: (cert: Certification) => void;
}) => (
  <div className="pr-3 shrink-0" aria-hidden={isDuplicate || undefined}>
    <button
      type="button"
      onClick={() => onSelect(cert)}
      tabIndex={isDuplicate ? -1 : undefined}
      aria-label={isDuplicate ? undefined : `Inspect ${cert.title} in full screen`}
      className="group w-[260px] sm:w-[276px] h-full text-left rounded-xl border border-border bg-card/85 hover:border-primary/50 hover:bg-card p-3.5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
    >
      <div>
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex items-center gap-2 min-w-0">
            <div
              className={`w-7 h-7 rounded-md shrink-0 flex items-center justify-center bg-gradient-to-br ${cert.gradient}`}
            >
              <cert.icon className="text-white" size={14} />
            </div>
            <h3 className="text-sm font-bold leading-snug line-clamp-2 group-hover:text-primary transition-colors">
              {cert.title}
            </h3>
          </div>
          <CheckCircle
            size={14}
            className="text-muted-foreground group-hover:text-primary transition-colors shrink-0 mt-0.5"
          />
        </div>

        {/* Issuer & Year */}
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <p className="text-xs font-semibold text-primary/80 truncate">{cert.issuer}</p>
          <span className="text-[11px] font-mono text-muted-foreground shrink-0">{cert.year}</span>
        </div>

        {/* Description */}
        <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-2 mb-2.5">
          {cert.description}
        </p>
      </div>

      {/* Skills/Tags */}
      <div className="flex flex-wrap gap-1">
        {cert.skills.slice(0, 3).map((skill) => (
          <span
            key={skill}
            className="px-1.5 py-0.5 text-[10px] uppercase tracking-wider rounded bg-secondary text-secondary-foreground"
          >
            {skill}
          </span>
        ))}
      </div>
    </button>
  </div>
);

const firstRow = certifications.slice(0, 6);
const secondRow = certifications.slice(6);
const years = ["all", ...Array.from(new Set(certifications.map((c) => c.year)))];

const CertificationsSection = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const [activeYear, setActiveYear] = useState<string>("all");

  const openFullScreen = (cert: Certification | null = null) => {
    setSelectedCert(cert);
    setActiveYear("all");
    setIsFullScreen(true);
  };

  const closeFullScreen = () => {
    setIsFullScreen(false);
    setSelectedCert(null);
  };

  useEffect(() => {
    const handler = (event: Event) => {
      const action = (event as CustomEvent<PortfolioAction>).detail;
      if (action?.openCertificationsFullScreen) {
        setSelectedCert(null);
        setActiveYear("all");
        setIsFullScreen(true);
      }
    };
    window.addEventListener(PORTFOLIO_ACTION_EVENT, handler);
    return () => window.removeEventListener(PORTFOLIO_ACTION_EVENT, handler);
  }, []);

  const filteredCertifications =
    activeYear === "all"
      ? certifications
      : certifications.filter((c) => c.year === activeYear);

  return (
    <section id="certifications" className="py-12 px-6">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between gap-3 mb-5"
        >
          <button
            type="button"
            onClick={() => openFullScreen(null)}
            className="text-left group focus:outline-none min-w-0"
          >
            <h2 className="text-2xl font-bold group-hover:text-primary transition-colors flex items-center gap-2">
              <span className="text-primary">●</span>
              <span className="truncate">Professional Certifications</span>
            </h2>
          </button>
          <button
            type="button"
            onClick={() => openFullScreen(null)}
            aria-label="Open Certifications in full screen"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border bg-secondary/40 hover:border-primary/40 hover:text-primary text-xs font-mono text-muted-foreground transition-colors shrink-0"
          >
            <Maximize2 size={12} />
            <span>Full View</span>
          </button>
        </motion.div>

        {/* Floating glass window */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`glass rounded-2xl py-4 relative overflow-hidden shadow-lg ${
            isPaused ? "marquee-paused" : ""
          }`}
        >
          {/* Floating window header bar */}
          <div className="px-4 pb-3 mb-3 border-b border-border/60 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[11px] font-mono text-muted-foreground min-w-0">
              <span className="relative flex h-2 w-2 shrink-0">
                {!isPaused && (
                  <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 animate-ping" />
                )}
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              <span className="truncate">
                {isPaused
                  ? "Paused · Click any card for full view"
                  : `${certifications.length} credentials · Click any card to expand`}
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-pressed={isPaused}
                aria-label={isPaused ? "Resume scrolling certificates" : "Pause scrolling certificates"}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-border bg-secondary/50 hover:border-primary/40 hover:text-primary text-[11px] font-mono text-muted-foreground transition-colors"
              >
                {isPaused ? <Play size={11} /> : <Pause size={11} />}
                <span>{isPaused ? "Play" : "Pause"}</span>
              </button>
            </div>
          </div>

          {/* Masked marquee tracks */}
          <div className="marquee-mask space-y-3 overflow-hidden">
            {/* Row 1: drifting left */}
            <div className="marquee-row overflow-hidden motion-reduce:overflow-x-auto">
              <div className="marquee-track-left flex w-max will-change-transform">
                {firstRow.map((cert) => (
                  <CertificateCard key={`r1-a-${cert.id}`} cert={cert} onSelect={openFullScreen} />
                ))}
                {firstRow.map((cert) => (
                  <CertificateCard
                    key={`r1-b-${cert.id}`}
                    cert={cert}
                    isDuplicate
                    onSelect={openFullScreen}
                  />
                ))}
              </div>
            </div>

            {/* Row 2: drifting right */}
            <div className="marquee-row overflow-hidden motion-reduce:overflow-x-auto">
              <div className="marquee-track-right flex w-max will-change-transform">
                {secondRow.map((cert) => (
                  <CertificateCard key={`r2-a-${cert.id}`} cert={cert} onSelect={openFullScreen} />
                ))}
                {secondRow.map((cert) => (
                  <CertificateCard
                    key={`r2-b-${cert.id}`}
                    cert={cert}
                    isDuplicate
                    onSelect={openFullScreen}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Full Screen Certifications View */}
      <FullScreenSectionView
        isOpen={isFullScreen}
        onClose={closeFullScreen}
        title="Professional Certifications"
        subtitle="Verified credentials across Agentic AI, Cloud AI, RPA, Software Engineering, and Data Science."
        count={certifications.length}
      >
        {/* Featured / Selected Certificate Spotlight */}
        {selectedCert && (
          <motion.div
            key={selectedCert.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 rounded-2xl border border-primary/50 bg-primary/5 p-6 shadow-md"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-3">
              <div className="flex items-start gap-3.5 min-w-0">
                <div
                  className={`w-11 h-11 rounded-xl shrink-0 flex items-center justify-center bg-gradient-to-br ${selectedCert.gradient}`}
                >
                  <selectedCert.icon className="text-white" size={20} />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-primary">
                    Selected Credential · {selectedCert.year}
                  </span>
                  <h3 className="text-xl font-bold leading-snug mt-0.5">{selectedCert.title}</h3>
                  <p className="text-sm font-semibold text-primary/85 mt-0.5">
                    {selectedCert.issuer}
                  </p>
                </div>
              </div>
              <a
                href={selectedCert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-primary/40 bg-primary/15 hover:bg-primary/25 text-primary text-sm font-medium transition-colors shrink-0"
              >
                <span>Open Certificate</span>
                <ExternalLink size={14} />
              </a>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              {selectedCert.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {selectedCert.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 text-[11px] uppercase tracking-wider rounded bg-secondary text-secondary-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {/* Year Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          {years.map((year) => {
            const count =
              year === "all"
                ? certifications.length
                : certifications.filter((c) => c.year === year).length;
            return (
              <button
                key={year}
                type="button"
                onClick={() => setActiveYear(year)}
                className={`px-3.5 py-1.5 rounded-full border text-xs font-mono transition-colors ${
                  activeYear === year
                    ? "border-primary/50 bg-primary/15 text-primary"
                    : "border-border bg-card/60 text-muted-foreground hover:text-foreground hover:border-primary/30"
                }`}
              >
                {year === "all" ? `All (${count})` : `${year} (${count})`}
              </button>
            );
          })}
        </div>

        {/* Full Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCertifications.map((cert, index) => {
            const isSelected = selectedCert?.id === cert.id;
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: Math.min(index, 6) * 0.03 }}
                onClick={() => setSelectedCert(cert)}
                className={`cursor-pointer rounded-xl border p-5 flex flex-col justify-between transition-colors ${
                  isSelected
                    ? "border-primary/60 bg-primary/5"
                    : "border-border bg-card/75 hover:border-primary/40"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-lg shrink-0 flex items-center justify-center bg-gradient-to-br ${cert.gradient}`}
                      >
                        <cert.icon className="text-white" size={16} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold leading-snug">{cert.title}</h3>
                        <p className="text-xs font-semibold text-primary/80 truncate mt-0.5">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-muted-foreground shrink-0">
                      {cert.year}
                    </span>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                    {cert.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-border/60 flex items-end justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-1.5 py-0.5 text-[10px] uppercase tracking-wider rounded bg-secondary text-secondary-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Open ${cert.title} certificate`}
                    className="p-1.5 rounded-md border border-border bg-secondary/40 hover:border-primary/40 hover:text-primary text-muted-foreground transition-colors shrink-0"
                  >
                    <ExternalLink size={13} />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </FullScreenSectionView>
    </section>
  );
};

export default CertificationsSection;
