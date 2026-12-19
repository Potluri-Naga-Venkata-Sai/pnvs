import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Download,
  FileText,
  Github,
  Linkedin,
  Code,
  Mail,
  MapPin,
  PlayCircle,
  ExternalLink,
} from "lucide-react";

const VIDEO_PORTFOLIO_URL =
  "https://drive.google.com/file/d/1SFNJbVUM0eo1OreCMr3veQY7eZYIgLA0/view?usp=sharing";
import SiLeetcode from "./icons/SiLeetcode";
import SiKaggle from "./icons/SiKaggle";
import RecruiterChatbot from "./RecruiterChatbot";

const EMAIL = "nagavenkatasaipotluri@gmail.com";

const navItems = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "activity", label: "Activity" },
  { id: "experience", label: "Experience" },
  { id: "academics", label: "Academics" },
  { id: "certifications", label: "Certifications" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const stats = [
  { value: "13", label: "Projects" },
  { value: "11", label: "Certifications" },
  { value: "500+", label: "DSA Solved" },
  { value: "8.02", label: "CGPA" },
];

const quickLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Potluri-Naga-Venkata-Sai",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/naga-venkata-sai-potluri",
    icon: Linkedin,
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/Naga_Venkata_Sai/",
    icon: SiLeetcode,
  },
  {
    label: "Kaggle",
    href: "https://www.kaggle.com/potlurisai",
    icon: SiKaggle,
  },
  {
    label: "HackerRank",
    href: "https://www.hackerrank.com/profile/nagavenkatasaip1",
    icon: Code,
  },
  {
    label: "Email",
    href: `mailto:${EMAIL}`,
    icon: Mail,
  },
];

const RecruiterSideRails = () => {
  const [activeId, setActiveId] = useState<string>("about");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const handleScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current = sections[0].id;
      for (const section of sections) {
        if (section.offsetTop <= marker) {
          current = section.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <>
      {/* ─── Left Rail: Status, At a Glance, Scroll-Spy Nav, Quick Resumes ─── */}
      <motion.aside
        aria-label="Portfolio navigation, highlights, and resume shortcuts"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, delay: 0.25 }}
        className="hidden xl:flex flex-col gap-2 fixed left-4 min-[1400px]:left-6 2xl:left-7 top-[70px] max-h-[calc(100vh-226px)] 2xl:max-h-[calc(100vh-244px)] overflow-y-auto terminal-scrollbar w-[236px] min-[1400px]:w-[252px] 2xl:w-[272px] z-30 pb-1"
      >
        {/* Status & Profile Card */}
        <div className="glass rounded-2xl p-2.5 shadow-sm shrink-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <span className="text-[11px] font-mono font-medium text-primary">
              Open to Opportunities
            </span>
          </div>
          <p className="text-xs font-semibold text-foreground leading-snug">
            B.Tech CSE (AI & ML)
          </p>
          <p className="text-[11px] text-muted-foreground flex items-center gap-1 mt-0.5">
            <MapPin size={10} className="shrink-0" />
            <span>India · Class of 2027</span>
          </p>
        </div>

        {/* At-a-Glance Impact Stats */}
        <div className="glass rounded-2xl p-2.5 shadow-sm shrink-0">
          <p className="pb-1 mb-2 text-[10px] font-mono uppercase tracking-wider text-muted-foreground border-b border-border/60">
            At a glance
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-border/70 bg-secondary/30 px-2 py-1.5 text-center"
              >
                <p className="text-sm font-bold text-primary leading-tight font-mono">
                  {stat.value}
                </p>
                <p className="text-[10px] text-muted-foreground leading-tight">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll-Spy Navigation */}
        <nav
          aria-label="Section navigation"
          className="glass rounded-2xl p-2.5 shadow-sm shrink-0"
        >
          <p className="px-2 pb-1 mb-1 text-[10px] font-mono uppercase tracking-wider text-muted-foreground border-b border-border/60">
            On this page
          </p>
          <ul className="grid grid-cols-2 gap-0.5">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`flex items-center gap-1.5 px-2 py-1 rounded-md text-[11px] transition-colors truncate ${
                      isActive
                        ? "bg-primary/10 text-primary font-semibold"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-all shrink-0 ${
                        isActive ? "bg-primary scale-110" : "bg-border"
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Quick CV Downloads */}
        <div className="glass rounded-2xl p-2.5 shadow-sm shrink-0">
          <p className="px-1 pb-1 mb-1.5 text-[10px] font-mono uppercase tracking-wider text-muted-foreground border-b border-border/60 flex items-center gap-1.5">
            <FileText size={11} className="text-primary" />
            <span>Quick Resume</span>
          </p>
          <div className="flex flex-col gap-1.5">
            <a
              href="/cv-robotics.pdf"
              download="Naga_Venkata_Sai_Resume_Robotics.pdf"
              className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border border-border bg-secondary/40 hover:border-primary/40 hover:text-primary text-xs font-medium text-foreground transition-colors"
            >
              <span>Robotics CV</span>
              <Download size={12} className="text-primary shrink-0" />
            </a>
            <a
              href="/cv-aiml.pdf"
              download="Naga_Venkata_Sai_Resume_AIML.pdf"
              className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border border-border bg-secondary/40 hover:border-primary/40 hover:text-primary text-xs font-medium text-foreground transition-colors"
            >
              <span>AI / ML CV</span>
              <Download size={12} className="text-primary shrink-0" />
            </a>
          </div>
        </div>

        {/* Video Portfolio Card (Left Bottom) */}
        <a
          href={VIDEO_PORTFOLIO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group glass rounded-2xl p-2.5 shadow-sm shrink-0 border-primary/30 hover:border-primary/60 transition-colors flex items-center justify-between gap-2.5"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0 group-hover:bg-primary/25 transition-colors">
              <PlayCircle size={17} className="text-primary" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors leading-tight truncate">
                Video Portfolio
              </p>
              <p className="text-[10px] font-mono text-muted-foreground leading-tight mt-0.5">
                Watch intro · Drive
              </p>
            </div>
          </div>
          <ExternalLink
            size={13}
            className="text-muted-foreground group-hover:text-primary transition-colors shrink-0"
          />
        </a>
      </motion.aside>

      {/* ─── Right Rail: Large Recruiter Chatbot & Quick Connect ─── */}
      <motion.aside
        aria-label="Recruiter chatbot and quick contact"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, delay: 0.25 }}
        className="hidden xl:flex flex-col gap-2.5 fixed right-4 min-[1400px]:right-6 2xl:right-7 top-6 bottom-5 w-[256px] min-[1400px]:w-[300px] 2xl:w-[336px] z-30"
      >
        <RecruiterChatbot />

        {/* Compact Connect & Copy Email */}
        <div className="glass rounded-2xl p-2.5 shadow-sm shrink-0">
          <div className="flex items-center justify-between gap-1 mb-2">
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  title={link.label}
                  aria-label={link.label}
                  className="flex items-center justify-center p-1.5 rounded-lg border border-border/70 bg-secondary/30 text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors flex-1"
                >
                  <Icon size={14} />
                </a>
              );
            })}
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="w-full flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-primary/30 bg-primary/10 hover:bg-primary/20 text-primary text-xs font-medium transition-colors"
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            <span>{copied ? "Email copied!" : "Copy email"}</span>
          </button>
        </div>
      </motion.aside>
    </>
  );
};

export default RecruiterSideRails;
