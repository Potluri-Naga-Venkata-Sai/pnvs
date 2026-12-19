export type PlatformIconKey =
  | "leetcode"
  | "codechef"
  | "geeksforgeeks"
  | "github"
  | "codingninjas"
  | "gmail"
  | "phone"
  | "globe"
  | "x";

export interface TerminalLine {
  type: "input" | "output" | "link" | "header" | "icon-line";
  content: string;
  url?: string;
  iconKey?: PlatformIconKey;
  iconColor?: string;
  prefix?: string;
}

const ASCII_BANNER = [
  "  ███╗   ██╗ █████╗  ██████╗  █████╗ ",
  "  ████╗  ██║██╔══██╗██╔════╝ ██╔══██╗",
  "  ██╔██╗ ██║███████║██║  ███╗███████║",
  "  ██║╚██╗██║██╔══██║██║   ██║██╔══██║",
  "  ██║ ╚████║██║  ██║╚██████╔╝██║  ██║",
  "  ╚═╝  ╚═══╝╚═╝  ╚═╝ ╚═════╝ ╚═╝  ╚═╝",
];

const GITHUB_BASE = "https://github.com/Potluri-Naga-Venkata-Sai";
const VIDEO_URL =
  "https://drive.google.com/file/d/1SFNJbVUM0eo1OreCMr3veQY7eZYIgLA0/view?usp=sharing";

export const TERMINAL_PROMPT = "Naga@portfolio:~$";

const COMMANDS: Record<string, (addOutput: (lines: TerminalLine[]) => void) => void> = {
  help: (add) => {
    add([
      { type: "output", content: "" },
      { type: "header", content: "  ╔══════════════════════════════════════════╗" },
      { type: "header", content: "  ║        AVAILABLE COMMANDS                ║" },
      { type: "header", content: "  ╚══════════════════════════════════════════╝" },
      { type: "output", content: "" },
      { type: "output", content: "  whoami          → Identity & role" },
      { type: "output", content: "  experience      → Work experience" },
      { type: "output", content: "  projects        → All 13 projects (4 tracks)" },
      { type: "output", content: "  robotics        → Robotics & Automation projects" },
      { type: "output", content: "  aiml            → AI / ML projects" },
      { type: "output", content: "  skills          → Technical skills" },
      { type: "output", content: "  education       → Academic background" },
      { type: "output", content: "  certifications  → All 11 certifications" },
      { type: "output", content: "  awards          → DSA & coding achievements" },
      { type: "output", content: "  resume          → Download CVs (Robotics / AI-ML)" },
      { type: "output", content: "  video           → Watch Video Portfolio (Drive)" },
      { type: "output", content: "  jd              → Open JD Auto-Match tool" },
      { type: "output", content: "  contact         → Email, phone & socials" },
      { type: "output", content: "  github          → Open GitHub profile" },
      { type: "output", content: "  linkedin        → Open LinkedIn profile" },
      { type: "output", content: "  kaggle          → Open Kaggle profile" },
      { type: "output", content: "  others          → Coding profiles" },
      { type: "output", content: "  neofetch        → System & profile info" },
      { type: "output", content: "  banner          → Show ASCII banner" },
      { type: "output", content: "  clear           → Clear terminal" },
      { type: "output", content: "  exit            → Close terminal" },
      { type: "output", content: "" },
    ]);
  },

  banner: (add) => {
    add([
      { type: "output", content: "" },
      ...ASCII_BANNER.map((line) => ({ type: "header" as const, content: line })),
      { type: "output", content: "" },
    ]);
  },

  whoami: (add) => {
    add([
      { type: "output", content: "" },
      { type: "header", content: "  ┌─── IDENTITY ──────────────────────────────────┐" },
      { type: "output", content: "  │" },
      { type: "output", content: "  │  Name      :  Naga Venkata Sai Potluri" },
      { type: "output", content: "  │  Handle    :  @Potluri-Naga-Venkata-Sai" },
      { type: "output", content: "  │  Role      :  Robotics & Automation Engineer" },
      { type: "output", content: "  │               AI & Software Developer" },
      { type: "output", content: "  │  Education :  B.Tech CSE (AI & ML), LPU (8.02)" },
      { type: "output", content: "  │  Status    :  Open to Opportunities (2027)" },
      { type: "output", content: "  │  Location  :  India" },
      { type: "output", content: "  │  Email     :  nagavenkatasaipotluri@gmail.com" },
      { type: "output", content: "  │  Phone     :  +91 9346138559" },
      { type: "output", content: "  │" },
      { type: "header", content: "  └───────────────────────────────────────────────┘" },
      { type: "output", content: "" },
    ]);
  },

  experience: (add) => {
    add([
      { type: "output", content: "" },
      { type: "header", content: "  ┌─── WORK EXPERIENCE & TRAINING ────────────────┐" },
      { type: "output", content: "  │" },
      { type: "output", content: "  │  ▸ AI-Powered NLP Intern" },
      { type: "output", content: "  │    Algo Tutor Academy  ·  Jun 2025 - Aug 2025" },
      { type: "output", content: "  │" },
      { type: "output", content: "  │    • NLP preprocessing: tokenization, stemming," },
      { type: "output", content: "  │      lemmatization, stop-word removal" },
      { type: "output", content: "  │    • Classical ML + RNNs, LSTMs, Transformers" },
      { type: "output", content: "  │    • Fine-tuned BERT & GPT for sentiment," },
      { type: "output", content: "  │      chatbots & text summarization (89% acc)" },
      { type: "output", content: "  │" },
      { type: "header", content: "  └───────────────────────────────────────────────┘" },
      { type: "output", content: "" },
    ]);
  },

  robotics: (add) => {
    add([
      { type: "output", content: "" },
      { type: "header", content: "  ┌─── ROBOTICS & AUTOMATION PROJECTS (2) ────────┐" },
      { type: "output", content: "  │" },
      { type: "output", content: "  │  01 ▸ Project Atlas — 6-Axis Robot Controller" },
      { type: "output", content: "  │       IK, Dijkstra planning, slip recovery" },
      { type: "output", content: "  │       34.4% faster exec · 9.1% less joint move" },
      { type: "link", content: `${GITHUB_BASE}/Naga_Venkata_Sai-s_Project_Atlas`, url: `${GITHUB_BASE}/Naga_Venkata_Sai-s_Project_Atlas`, prefix: "  │       Repo → " },
      { type: "output", content: "  │" },
      { type: "output", content: "  │  02 ▸ LinkedIn AI Automation Engine" },
      { type: "output", content: "  │       Make.com · Gemini · NewsAPI · HITL gate" },
      { type: "link", content: `${GITHUB_BASE}/LinkedIn-AI-Automation`, url: `${GITHUB_BASE}/LinkedIn-AI-Automation`, prefix: "  │       Repo → " },
      { type: "output", content: "  │" },
      { type: "header", content: "  └───────────────────────────────────────────────┘" },
      { type: "output", content: "" },
    ]);
  },

  aiml: (add) => {
    add([
      { type: "output", content: "" },
      { type: "header", content: "  ┌─── AI / ML PROJECTS (5) ──────────────────────┐" },
      { type: "output", content: "  │" },
      { type: "output", content: "  │  01 ▸ Wood Knot & Decay Defect Detection" },
      { type: "output", content: "  │       [PyTorch · MobileNetV3-Large · FastAPI]" },
      { type: "output", content: "  │  02 ▸ News Article Summarizer (BART / HF)" },
      { type: "output", content: "  │       [88% ROUGE/coherence · Flask/Streamlit]" },
      { type: "output", content: "  │  03 ▸ Mood-Based Telugu Songs Recommendation" },
      { type: "output", content: "  │  04 ▸ Climate Risk Dashboard (Forecasting)" },
      { type: "output", content: "  │  05 ▸ AI Plant Health Detection (CNN/OpenCV)" },
      { type: "output", content: "  │" },
      { type: "header", content: "  └───────────────────────────────────────────────┘" },
      { type: "output", content: "" },
    ]);
  },

  projects: (add) => {
    add([
      { type: "output", content: "" },
      { type: "header", content: "  ┌─── ALL PROJECTS (13 · 4 TRACKS) ──────────────┐" },
      { type: "output", content: "  │" },
      { type: "output", content: "  │  [Robotics & Automation · 2]" },
      { type: "output", content: "  │   • Project Atlas (6-Axis Arm IK & Dijkstra)" },
      { type: "output", content: "  │   • LinkedIn AI Automation (Make.com · HITL)" },
      { type: "output", content: "  │" },
      { type: "output", content: "  │  [AI / ML · 5]" },
      { type: "output", content: "  │   • Wood Knot & Decay Defect Detection" },
      { type: "output", content: "  │   • News Article Summarizer (Hugging Face)" },
      { type: "output", content: "  │   • Mood-Based Telugu Songs Recommendation" },
      { type: "output", content: "  │   • Climate Risk Dashboard" },
      { type: "output", content: "  │   • AI Plant Health Detection" },
      { type: "output", content: "  │" },
      { type: "output", content: "  │  [Web / Full Stack · 2]" },
      { type: "output", content: "  │   • Crackly — AI Interview Prep Platform" },
      { type: "output", content: "  │   • Fieldnote — Product Home Page" },
      { type: "output", content: "  │" },
      { type: "output", content: "  │  [C++ / Java / Python · 4]" },
      { type: "output", content: "  │   • Sol — C++ MQTT Broker (kqueue + Trie)" },
      { type: "output", content: "  │   • Smart Delivery System (Java + MySQL)" },
      { type: "output", content: "  │   • End-to-End Supply Chain Analytics" },
      { type: "output", content: "  │   • PII Redaction Tool (Presidio + spaCy)" },
      { type: "output", content: "  │" },
      { type: "output", content: '  │  Tip: run "robotics" or "aiml" for details.' },
      { type: "header", content: "  └───────────────────────────────────────────────┘" },
      { type: "output", content: "" },
    ]);
  },

  skills: (add) => {
    add([
      { type: "output", content: "" },
      { type: "header", content: "  ┌─── TECHNICAL SKILLS ──────────────────────────┐" },
      { type: "output", content: "  │" },
      { type: "output", content: "  │  Languages" },
      { type: "output", content: "  │    C++ · C · Java 8+ · Python 3 · TS · JS · SQL · Go" },
      { type: "output", content: "  │" },
      { type: "output", content: "  │  Robotics & Automation" },
      { type: "output", content: "  │    IK · Motion Planning · Three.js · Dijkstra" },
      { type: "output", content: "  │    Automation Anywhere · RPA · UiPath · Make · n8n" },
      { type: "output", content: "  │" },
      { type: "output", content: "  │  AI & ML" },
      { type: "output", content: "  │    PyTorch · TensorFlow · Hugging Face · scikit-learn" },
      { type: "output", content: "  │    NumPy · Pandas · spaCy · NLTK · CV · NLP · LLMs" },
      { type: "output", content: "  │" },
      { type: "output", content: "  │  Web, APIs & Cloud" },
      { type: "output", content: "  │    FastAPI · Flask · Streamlit · Next.js 15 · React 19" },
      { type: "output", content: "  │    Supabase · AWS · Docker · K8s · CI/CD · Vercel" },
      { type: "output", content: "  │" },
      { type: "output", content: "  │  Core CS" },
      { type: "output", content: "  │    DSA (500+) · OS · OOPs · Networks · DBMS · System" },
      { type: "output", content: "  │" },
      { type: "header", content: "  └───────────────────────────────────────────────┘" },
      { type: "output", content: "" },
    ]);
  },

  education: (add) => {
    add([
      { type: "output", content: "" },
      { type: "header", content: "  ┌─── EDUCATION ─────────────────────────────────┐" },
      { type: "output", content: "  │" },
      { type: "output", content: "  │  🎓 B.Tech, CSE (AI & ML)" },
      { type: "output", content: "  │     Lovely Professional University, Punjab" },
      { type: "output", content: "  │     Aug 2023 — Present  ·  CGPA: 8.02" },
      { type: "output", content: "  │" },
      { type: "output", content: "  │  📘 Higher Secondary (Class XII)" },
      { type: "output", content: "  │     Sarada Educational Institutions, Vijayawada" },
      { type: "output", content: "  │     Apr 2021 — Mar 2023  ·  78.4%" },
      { type: "output", content: "  │" },
      { type: "output", content: "  │  📗 Secondary Education (Class X)" },
      { type: "output", content: "  │     Sri Chaitanya Educational Institutions" },
      { type: "output", content: "  │     Apr 2020 — Mar 2021  ·  99.9%" },
      { type: "output", content: "  │" },
      { type: "header", content: "  └───────────────────────────────────────────────┘" },
      { type: "output", content: "" },
    ]);
  },

  certifications: (add) => {
    add([
      { type: "output", content: "" },
      { type: "header", content: "  ┌─── CERTIFICATIONS (11) ───────────────────────┐" },
      { type: "output", content: "  │" },
      { type: "output", content: "  │  ★ Building AI Agents & Agentic Workflows (IBM)" },
      { type: "output", content: "  │  ★ Agentic AI Foundations Associate (Oracle)" },
      { type: "output", content: "  │  ★ OCI 2025 AI Foundations Associate (Oracle)" },
      { type: "output", content: "  │  ★ Intro to Software Engineering (IBM)" },
      { type: "output", content: "  │  ★ Certified Essentials Automation Pro (AA RPA)" },
      { type: "output", content: "  │  • AI-Powered NLP (Algo Tutor Academy)" },
      { type: "output", content: "  │  • Advanced Data Science & GenAI (Algo Tutor)" },
      { type: "output", content: "  │  • SQL Basic (HackerRank)" },
      { type: "output", content: "  │  • Mastering in C · Intro to Python · RWD" },
      { type: "output", content: "  │" },
      { type: "header", content: "  └───────────────────────────────────────────────┘" },
      { type: "output", content: "" },
    ]);
  },

  awards: (add) => {
    add([
      { type: "output", content: "" },
      { type: "header", content: "  ┌─── CODING ACHIEVEMENTS ───────────────────────┐" },
      { type: "output", content: "  │" },
      { type: "output", content: "  │  🏆 500+ DSA problems solved (LC · GFG · HR)" },
      { type: "output", content: "  │  🥇 Gold Badges: Python · Problem Solving · C++" },
      { type: "output", content: "  │  ⭐ 5★ C++  ·  4★ Python  ·  4★ C (HackerRank)" },
      { type: "output", content: "  │" },
      { type: "icon-line", content: "  │  LeetCode", iconKey: "leetcode", iconColor: "#FFA116", url: "https://leetcode.com/u/Naga_Venkata_Sai/" },
      { type: "icon-line", content: "  │  HackerRank", iconKey: "codechef", iconColor: "#00EA64", url: "https://www.hackerrank.com/profile/nagavenkatasaip1" },
      { type: "icon-line", content: "  │  GitHub", iconKey: "github", iconColor: "#e2e2e2", url: GITHUB_BASE },
      { type: "output", content: "  │" },
      { type: "header", content: "  └───────────────────────────────────────────────┘" },
      { type: "output", content: "" },
    ]);
  },

  contact: (add) => {
    add([
      { type: "output", content: "" },
      { type: "header", content: "  ┌─── CONTACT INFO ──────────────────────────────┐" },
      { type: "output", content: "  │" },
      { type: "icon-line", content: "  │  Email    :  nagavenkatasaipotluri@gmail.com", iconKey: "gmail", iconColor: "#EA4335" },
      { type: "icon-line", content: "  │  Phone    :  +91 9346138559", iconKey: "phone", iconColor: "#22c55e" },
      { type: "icon-line", content: "  │  Website  :  nagavenkatasaiportfolio.me", iconKey: "globe", iconColor: "#699cff" },
      { type: "link", content: "linkedin.com/in/naga-venkata-sai-potluri", url: "https://www.linkedin.com/in/naga-venkata-sai-potluri", prefix: "  │  LinkedIn :  " },
      { type: "link", content: "github.com/Potluri-Naga-Venkata-Sai", url: GITHUB_BASE, prefix: "  │  GitHub   :  " },
      { type: "output", content: "  │" },
      { type: "header", content: "  └───────────────────────────────────────────────┘" },
      { type: "output", content: "" },
    ]);
  },

  resume: (add) => {
    add([
      { type: "output", content: "" },
      { type: "output", content: "  📄 Download Resume:" },
      { type: "output", content: "" },
      { type: "link", content: "/cv-robotics.pdf", url: "/cv-robotics.pdf", prefix: "  [1] Robotics Engineer → " },
      { type: "link", content: "/cv-aiml.pdf", url: "/cv-aiml.pdf", prefix: "  [2] AI/ML Specialized → " },
      { type: "link", content: "/cv-general.pdf", url: "/cv-general.pdf", prefix: "  [3] General CV        → " },
      { type: "output", content: "" },
    ]);
  },

  video: (add) => {
    window.open(VIDEO_URL, "_blank");
    add([
      { type: "output", content: "" },
      { type: "link", content: "Watch Video Portfolio (Google Drive)", url: VIDEO_URL, prefix: "  🎥 Opening → " },
      { type: "output", content: "" },
    ]);
  },

  jd: (add) => {
    document.getElementById("jd-matcher")?.scrollIntoView({ behavior: "smooth" });
    add([
      { type: "output", content: "" },
      { type: "output", content: "  🎯 Scrolling to JD Auto-Match section..." },
      { type: "output", content: "" },
    ]);
  },

  github: (add) => {
    window.open(GITHUB_BASE, "_blank");
    add([
      { type: "output", content: "" },
      { type: "output", content: "  Opening GitHub → github.com/Potluri-Naga-Venkata-Sai ..." },
      { type: "output", content: "" },
    ]);
  },

  linkedin: (add) => {
    window.open("https://www.linkedin.com/in/naga-venkata-sai-potluri", "_blank");
    add([
      { type: "output", content: "" },
      { type: "output", content: "  Opening LinkedIn → linkedin.com/in/naga-venkata-sai-potluri ..." },
      { type: "output", content: "" },
    ]);
  },

  kaggle: (add) => {
    window.open("https://www.kaggle.com/potlurisai", "_blank");
    add([
      { type: "output", content: "" },
      { type: "output", content: "  Opening Kaggle → kaggle.com/potlurisai ..." },
      { type: "output", content: "" },
    ]);
  },

  others: (add) => {
    add([
      { type: "output", content: "" },
      { type: "header", content: "  ┌─── CODING PROFILES ───────────────────────────┐" },
      { type: "output", content: "  │" },
      { type: "link", content: "leetcode.com/u/Naga_Venkata_Sai/", url: "https://leetcode.com/u/Naga_Venkata_Sai/", prefix: "  │  LeetCode    → " },
      { type: "link", content: "hackerrank.com/nagavenkatasaip1", url: "https://www.hackerrank.com/profile/nagavenkatasaip1", prefix: "  │  HackerRank  → " },
      { type: "link", content: "kaggle.com/potlurisai", url: "https://www.kaggle.com/potlurisai", prefix: "  │  Kaggle      → " },
      { type: "output", content: "  │" },
      { type: "header", content: "  └───────────────────────────────────────────────┘" },
      { type: "output", content: "" },
    ]);
  },

  neofetch: (add) => {
    add([
      { type: "output", content: "" },
      { type: "header", content: "         [o_o]        Naga@portfolio" },
      { type: "header", content: "        /|###|\\       ──────────────────────────" },
      { type: "output", content: "         d   b        Name:      Naga Venkata Sai Potluri" },
      { type: "output", content: "                      Role:      Robotics & Automation Eng." },
      { type: "output", content: "                      Focus:     AI/ML · RPA · Full-Stack" },
      { type: "output", content: "                      Uni:       LPU (B.Tech CSE AI & ML)" },
      { type: "output", content: "                      CGPA:      8.02  (Class of 2027)" },
      { type: "output", content: "                      Projects:  13 across 4 tracks" },
      { type: "output", content: "                      Certs:     11 (Oracle, IBM, AA RPA)" },
      { type: "output", content: "                      DSA:       500+ solved (3 Gold badges)" },
      { type: "output", content: "                      GitHub:    Potluri-Naga-Venkata-Sai" },
      { type: "output", content: "                      Status:    Open to Opportunities" },
      { type: "output", content: "" },
      { type: "header", content: "        ██ ██ ██ ██ ██ ██ ██ ██" },
      { type: "output", content: "" },
    ]);
  },
};

export const COMMAND_LIST = [
  "help",
  "whoami",
  "experience",
  "projects",
  "robotics",
  "aiml",
  "skills",
  "education",
  "certifications",
  "awards",
  "resume",
  "video",
  "jd",
  "contact",
  "github",
  "linkedin",
  "kaggle",
  "others",
  "neofetch",
  "banner",
  "clear",
  "exit",
];

export const WELCOME_LINES: TerminalLine[] = [
  ...ASCII_BANNER.map((line) => ({ type: "header" as const, content: line })),
  { type: "output", content: "" },
  { type: "output", content: "  Welcome to Naga Venkata Sai's portfolio terminal v3.0." },
  { type: "output", content: "  Robotics & Automation Engineer  |  AI & Software Developer" },
  { type: "output", content: '  Type "help" to see commands (try: projects, robotics, resume, video).' },
  { type: "output", content: "" },
];

export default COMMANDS;
