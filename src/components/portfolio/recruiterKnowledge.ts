import type { PortfolioAction } from "./portfolioControl";

export interface BotLink {
  label: string;
  href: string;
  download?: string;
}

export interface BotAnswer {
  text: string;
  links?: BotLink[];
  suggestions?: string[];
  action?: PortfolioAction;
}

interface KnowledgeEntry {
  keywords: string[];
  phrases?: string[];
  answer: BotAnswer;
  priority?: number;
}

const EMAIL = "nagavenkatasaipotluri@gmail.com";
const GITHUB = "https://github.com/Potluri-Naga-Venkata-Sai";
const LINKEDIN = "https://www.linkedin.com/in/naga-venkata-sai-potluri";

const KNOWLEDGE: KnowledgeEntry[] = [
  // Greetings & Conversational Small Talk
  {
    keywords: ["hi", "hello", "hey", "greetings", "namaste", "yo", "sup"],
    phrases: ["good morning", "good afternoon", "good evening"],
    answer: {
      text: "Hello! Great to meet you. I'm ATLAS-Jr, Sai's portfolio assistant. How can I help you explore his robotics, automation, AI/ML, or software engineering background?",
      suggestions: ["Why hire Sai?", "Robotics projects", "AI/ML projects", "Download resume"],
    },
    priority: 2,
  },
  {
    keywords: ["doing", "going", "feeling"],
    phrases: [
      "how are you",
      "how r u",
      "how's it going",
      "hows it going",
      "how are things",
      "how do you do",
      "how is your day",
      "what's up",
      "whats up",
    ],
    answer: {
      text: "I'm doing great, thanks for asking! All systems are green and ready to help you get to know Naga Venkata Sai Potluri. How are you doing today?",
      suggestions: ["Why hire Sai?", "Robotics projects", "Skills", "Contact"],
    },
    priority: 11,
  },
  {
    keywords: ["fine", "good", "great", "well", "awesome", "cool", "nice", "impressive", "wonderful", "amazing"],
    phrases: ["i am good", "i'm good", "i am fine", "i'm fine", "doing good", "doing great", "sounds good", "looks good", "well done"],
    answer: {
      text: "Glad to hear that! Feel free to ask about Sai's robotics controllers, AI/ML systems, certifications, or download either of his resumes anytime.",
      suggestions: ["Project Atlas", "Crackly", "Certifications", "Download resume"],
    },
    priority: 5,
  },
  {
    keywords: ["thanks", "thank", "appreciate", "cheers", "thx"],
    phrases: ["thank you", "thanks a lot", "much appreciated"],
    answer: {
      text: "You're very welcome! If you'd like to connect with Sai directly, I can share his email, LinkedIn, or resumes.",
      links: [
        { label: "Email Sai", href: `mailto:${EMAIL}` },
        { label: "LinkedIn", href: LINKEDIN },
      ],
      suggestions: ["Download resume", "Video portfolio", "Contact"],
    },
    priority: 11,
  },
  {
    keywords: ["bye", "goodbye", "cya", "farewell", "later"],
    phrases: ["see you", "have a good day", "have a nice day", "talk later"],
    answer: {
      text: "Thanks for visiting Sai's portfolio! Have a wonderful day, and feel free to reach out whenever you'd like to schedule a conversation.",
      links: [{ label: "Email Sai", href: `mailto:${EMAIL}` }],
    },
    priority: 11,
  },
  {
    keywords: ["name", "assistant", "bot", "robot", "atlas-jr"],
    phrases: [
      "who are you",
      "what is your name",
      "what's your name",
      "whats your name",
      "are you real",
      "are you a bot",
      "are you an ai",
      "are you human",
    ],
    answer: {
      text: "I'm ATLAS-Jr, the interactive assistant on Naga Venkata Sai Potluri's portfolio (named after his autonomous 6-axis robotics project, Project Atlas!). I can answer questions about his work, skills, certifications, and resumes.",
      suggestions: ["Project Atlas", "Why hire Sai?", "Skills", "Download resume"],
    },
    priority: 11,
  },
  {
    keywords: ["help", "commands", "menu", "guide"],
    phrases: ["what can you do", "can you help", "how can you help", "what can i ask"],
    answer: {
      text: "I can help with:\n• Projects (Robotics, AI/ML, Web, C++/Java/Python)\n• Skills, Tech Stack & Certifications (11)\n• Experience (Algo Tutor Academy NLP Intern)\n• Education (LPU · CGPA 8.02) & 500+ DSA\n• Resumes, Video Portfolio & Contact Info",
      suggestions: ["Robotics projects", "AI/ML projects", "Experience", "Download resume"],
    },
    priority: 9,
  },
  {
    keywords: ["joke", "funny", "fun", "fact"],
    phrases: ["tell me a joke", "fun fact", "tell me something interesting"],
    answer: {
      text: "Why did the robot arm go to therapy? It kept getting stuck in inverse kinematics loops! On a real note, Sai optimized Project Atlas to cut simulation time by 34.4% and solved 500+ DSA problems.",
      suggestions: ["Project Atlas", "DSA & achievements", "Why hire Sai?"],
    },
    priority: 11,
  },
  {
    keywords: ["location", "city", "country", "where", "india", "vijayawada", "punjab", "jalandhar"],
    phrases: ["where are you from", "where is he based", "where does sai live", "current location"],
    answer: {
      text: "Naga Venkata Sai is from Vijayawada, Andhra Pradesh, India, and is currently pursuing his B.Tech in CSE (AI & ML) at Lovely Professional University in Jalandhar, Punjab. He is open to internships, full-time roles, and relocation/remote opportunities.",
      suggestions: ["Availability", "Contact", "Download resume"],
    },
    priority: 8,
  },
  {
    keywords: ["relocate", "remote", "hybrid", "schedule", "interview", "notice", "joining", "salary", "ctc", "expectation"],
    phrases: ["when can you join", "schedule an interview", "open to relocate", "salary expectation", "are you available"],
    answer: {
      text: "Sai is actively open to Robotics, Automation, AI/ML, and Software Engineering opportunities (internships & full-time, Class of 2027). For interview scheduling, joining dates, or compensation details, please reach out directly via email or phone (+91 9346138559).",
      links: [
        { label: "Email Sai", href: `mailto:${EMAIL}` },
        { label: "LinkedIn", href: LINKEDIN },
      ],
      suggestions: ["Download resume", "Why hire Sai?", "Contact"],
    },
    priority: 8,
  },
  {
    keywords: ["weakness", "weaknesses", "improve", "hobby", "hobbies"],
    phrases: ["biggest weakness", "what are your hobbies", "free time"],
    answer: {
      text: "Sai is constantly sharpening his depth in systems engineering and robotics simulation — balancing competitive coding (500+ DSA) with real end-to-end builds like Project Atlas, Sol MQTT Broker, and Crackly. For a candid conversation about goals and growth areas, feel free to connect with him directly!",
      links: [{ label: "Contact Sai", href: "#contact" }],
      suggestions: ["Why hire Sai?", "Projects", "Experience"],
    },
    priority: 7,
  },
  // Portfolio navigation / interactive controls
  {
    keywords: ["terminal", "shell", "console", "cli"],
    phrases: ["open terminal", "show terminal", "launch terminal"],
    answer: {
      text: "Opening the interactive portfolio terminal for you! Try typing 'help', 'robotics', 'projects', or 'neofetch'.",
      action: { openTerminal: true },
    },
    priority: 12,
  },
  {
    keywords: ["match", "jd", "matcher"],
    phrases: ["jd match", "job description", "match my jd", "auto match"],
    answer: {
      text: "Taking you to JD Auto-Match! Paste any job description to get a verified skill match score and the best resume to download.",
      action: { scrollTo: "jd-matcher" },
      suggestions: ["Robotics projects", "AI/ML projects", "Download resume"],
    },
    priority: 10,
  },
  {
    keywords: ["fullscreen"],
    phrases: ["all projects", "open projects", "full view projects", "show all projects"],
    answer: {
      text: "Opening all 13 projects in Full View so you can filter and explore every category comfortably!",
      action: { openProjectsFullScreen: true },
    },
    priority: 10,
  },
  {
    keywords: [],
    phrases: ["all certificates", "all certifications", "open certificates", "open certifications", "show all certs"],
    answer: {
      text: "Opening all 11 verified certifications in Full View with year filters and direct verification links!",
      action: { openCertificationsFullScreen: true },
    },
    priority: 10,
  },
  {
    keywords: [],
    phrases: ["all skills", "open skills", "full view skills", "show all skills"],
    answer: {
      text: "Opening all 8 categorized skill groups in Full View!",
      action: { openSkillsFullScreen: true },
    },
    priority: 10,
  },
  // Specific projects (high priority so direct project questions match cleanly)
  {
    keywords: ["atlas", "6-axis", "arm", "dijkstra", "kinematics", "gripper", "workcell"],
    phrases: ["project atlas", "robot controller", "motion planning"],
    answer: {
      text: "Here's how Project Atlas works end to end. First, the Python controller scans the 3D simulated workcell and reads the target object's pose even with sensor noise. Next, it solves inverse kinematics and checks for collisions — if an obstacle blocks the path, it builds a 3D waypoint grid and runs Dijkstra's algorithm with shortcutting to route safely around it. Finally, it closes the gripper, checks for slip faults and retries if needed, places the part, and retracts. Overall, it cut simulation time by 34.4% and joint movement by 9.1%.",
      links: [
        {
          label: "View on GitHub",
          href: `${GITHUB}/Naga_Venkata_Sai-s_Project_Atlas`,
        },
      ],
      suggestions: ["LinkedIn automation", "Robotics CV", "Other projects"],
      action: { scrollTo: "projects", projectCategory: "robotics-projects" },
    },
    priority: 10,
  },
  {
    keywords: ["linkedin", "make.com", "make", "newsapi", "hitl", "ghostwriter"],
    phrases: ["linkedin automation", "human in the loop"],
    answer: {
      text: "The LinkedIn AI Automation Engine runs across two Make.com scenarios. First, on a weekday schedule, it pulls fresh industry news from NewsAPI, asks Google Gemini to rank and pick the best article, drafts a post with a hook and question, attaches a unique approval ID, and emails you an HTML preview. Then a 24/7 webhook waits for your click — Reject ends the run safely, while Approve checks a Data Store for that approval ID to prevent duplicate posting before publishing straight to LinkedIn.",
      links: [
        {
          label: "View on GitHub",
          href: `${GITHUB}/LinkedIn-AI-Automation`,
        },
      ],
      suggestions: ["Project Atlas", "Automation certs", "Skills"],
      action: { scrollTo: "projects", projectCategory: "robotics-projects" },
    },
    priority: 10,
  },
  {
    keywords: ["wood", "knot", "timber", "lumber", "decay", "mobilenet", "mobilenetv3"],
    phrases: ["wood knot", "defect detection", "timber sorting"],
    answer: {
      text: "Here's the workflow for Wood Knot & Decay Defect Detection. An operator uploads a timber photo on the web dashboard, which sends it to the FastAPI backend. The server resizes the image to 224x224 and runs inference through a fine-tuned MobileNetV3-Large PyTorch model across five defect classes: Sound Knot, Dead Knot, Crack, Pin Hole, and Rot or Decay. Finally, it returns the predicted defect, confidence score, and latency so the dashboard can plot a Chart.js probability chart and grading recommendation.",
      links: [
        {
          label: "View on GitHub",
          href: `${GITHUB}/wood_knot_defect_detection_system`,
        },
      ],
      suggestions: ["Crackly", "AI/ML CV", "Certifications"],
      action: { scrollTo: "projects", projectCategory: "ai-ml-projects" },
    },
    priority: 10,
  },
  {
    keywords: ["crackly", "interview", "whisper", "playht", "monaco", "mediapipe"],
    phrases: ["mock interview", "interview prep"],
    answer: {
      text: "Here's how Crackly works. First, a candidate signs in with Supabase and uploads their resume, which FastAPI parses with PyPDF. Then GPT-4o, Gemini, and Groq generate personalized interview tracks across 10+ modules like DSA, SQL, and System Design. During practice, users do voice-to-voice mock interviews via Whisper and PlayHT, code in Monaco Editor with AI complexity feedback, track attention with MediaPipe, and sync all Recharts analytics across devices through Supabase.",
      links: [
        { label: "Live Demo", href: "https://crackly-woad.vercel.app" },
        { label: "GitHub", href: `${GITHUB}/Crackly` },
      ],
      suggestions: ["Web projects", "AI/ML projects", "Skills"],
      action: { scrollTo: "projects", projectCategory: "web-projects" },
    },
    priority: 10,
  },
  {
    keywords: ["fieldnote", "acdyon"],
    phrases: ["frontend assessment"],
    answer: {
      text: "Fieldnote is a responsive dark/light product landing page built with React 19, TypeScript, Vite, and Tailwind CSS v4 — featuring custom CSS variables, glassmorphic floating dock, glowing orbs, and an interactive demo preview.",
      links: [
        { label: "Live Demo", href: "https://acdy-on-frontend-assessment.vercel.app" },
        { label: "GitHub", href: `${GITHUB}/AcdyOn-Frontend-Assessment` },
      ],
      suggestions: ["Crackly", "Web projects", "Contact"],
      action: { scrollTo: "projects", projectCategory: "web-projects" },
    },
    priority: 10,
  },
  {
    keywords: ["mqtt", "sol", "kqueue", "broker", "trie", "iot", "mosquitto"],
    phrases: ["mqtt broker"],
    answer: {
      text: "Sol handles MQTT messaging from scratch without threads. When a client connects, a macOS kqueue event loop tracks socket events asynchronously. Each client moves through a four-step state machine — reading the header, decoding length, buffering payload, and sending — so fragmented TCP packets never break parsing. Finally, published topics walk a custom prefix Trie that matches '+' and '#' wildcards, queues messages for subscribers, and flushes them over kqueue.",
      links: [{ label: "View on GitHub", href: `${GITHUB}/MQTT-Broker` }],
      suggestions: ["Smart Delivery System", "C++ skills", "All projects"],
      action: { scrollTo: "projects", projectCategory: "language-projects" },
    },
    priority: 10,
  },
  {
    keywords: ["delivery", "lru", "jdbc", "maven", "warehouse", "courier"],
    phrases: ["smart delivery"],
    answer: {
      text: "Smart Delivery System follows a clean Java Model-DAO-Service workflow. Once authenticated, shipments are checked against warehouse capacity, the service layer runs Dijkstra's shortest-path algorithm to optimize routes and calculate dynamic fees, and available couriers are assigned. MySQL stores state through pooled JDBC connections, an LRU cache speeds repeat lookups, and multithreaded tasks handle notifications.",
      links: [{ label: "View on GitHub", href: `${GITHUB}/Smart_Delivery_System` }],
      suggestions: ["MQTT Broker", "Supply Chain Analytics", "Skills"],
      action: { scrollTo: "projects", projectCategory: "language-projects" },
    },
    priority: 10,
  },
  {
    keywords: ["supply", "chain", "duckdb", "powerbi", "dax", "otif", "pareto", "etl"],
    phrases: ["supply chain", "power bi"],
    answer: {
      text: "Here's the Supply Chain Analytics pipeline. Raw operational data is cleaned and loaded by Python ETL into a normalized 3NF schema with over 96,000 records across 10 tables in SQL Server and DuckDB. Next, 30 SQL queries calculate Pareto ABC tiers, dead stock, supplier lead-time variance, and OTIF rates. Those outputs feed an interactive Chart.js dashboard and a Power BI model with over 40 DAX measures.",
      links: [
        { label: "View on GitHub", href: `${GITHUB}/End-to-End-Supply-Chain-Analytics` },
      ],
      suggestions: ["PII Redaction Tool", "AI/ML projects", "Skills"],
      action: { scrollTo: "projects", projectCategory: "language-projects" },
    },
    priority: 10,
  },
  {
    keywords: ["pii", "redaction", "presidio", "faker", "aadhaar", "pan", "cin", "docx"],
    phrases: ["pii redaction", "red herring"],
    answer: {
      text: "The PII Redaction Tool takes a complex financial DOCX file and walks both body paragraphs and embedded table cells with python-docx. It pairs spaCy NER inside Microsoft Presidio for names, emails, and phones with custom regex patterns for Indian PAN, Aadhaar, and CIN numbers. Detected spans are sorted in reverse index order so positions never shift, then swapped with realistic en_IN Faker values while preserving layout — achieving 75.0% precision on evaluation.",
      links: [{ label: "View on GitHub", href: `${GITHUB}/pii-redaction-tool` }],
      suggestions: ["NLP experience", "Python projects", "Resume"],
      action: { scrollTo: "projects", projectCategory: "language-projects" },
    },
    priority: 10,
  },
  {
    keywords: ["summarizer", "bart", "newspaper3k", "rouge"],
    phrases: ["news article", "article summarizer"],
    answer: {
      text: "News Article Summarizer extracts articles via BeautifulSoup/newspaper3k and generates abstractive summaries using Hugging Face BART & Transformers — improving coherence by 35%, cutting parsing errors by 40%, and reaching 88% ROUGE/coherence accuracy.",
      links: [
        { label: "Live Demo", href: "https://news-article-summarizer-gd37.onrender.com" },
        { label: "GitHub", href: `${GITHUB}/News_Article_Summarizer` },
      ],
      suggestions: ["AI/ML projects", "Experience", "Contact"],
      action: { scrollTo: "projects", projectCategory: "ai-ml-projects" },
    },
    priority: 9,
  },
  {
    keywords: ["telugu", "songs", "mood", "music"],
    phrases: ["mood based", "telugu songs"],
    answer: {
      text: "Mood-Based Telugu Songs Recommendation classifies user emotions using ML to recommend personalized Telugu tracks via an interactive Streamlit/Python interface.",
      links: [
        { label: "GitHub", href: `${GITHUB}/Mood-based-Telugu-Songs-Suggestion` },
      ],
      suggestions: ["AI/ML projects", "Skills", "Resume"],
      action: { scrollTo: "projects", projectCategory: "ai-ml-projects" },
    },
    priority: 9,
  },
  {
    keywords: ["climate", "weather", "co2", "open-meteo", "plotly"],
    phrases: ["climate risk"],
    answer: {
      text: "Climate Risk Dashboard analyzes real-time weather anomalies and CO₂ trends using Open-Meteo APIs, Plotly visualizations, TextBlob sentiment analysis, and Groq LLaMA 3 for environmental risk insights.",
      links: [
        { label: "GitHub", href: `${GITHUB}/Climate_Risk_Dashboard_Project` },
      ],
      suggestions: ["AI/ML projects", "Experience", "Contact"],
      action: { scrollTo: "projects", projectCategory: "ai-ml-projects" },
    },
    priority: 9,
  },
  {
    keywords: ["plant", "crop", "leaf", "disease", "cnn", "opencv"],
    phrases: ["plant health", "plant disease"],
    answer: {
      text: "AI Plant Health Detection uses TensorFlow, CNNs, and OpenCV to detect crop leaf diseases early from images, helping farmers identify plant health issues quickly.",
      links: [
        { label: "GitHub", href: `${GITHUB}/AI-driven-Plant-health-detection` },
      ],
      suggestions: ["Wood Defect Detection", "AI/ML projects", "Skills"],
      action: { scrollTo: "projects", projectCategory: "ai-ml-projects" },
    },
    priority: 9,
  },

  // Category questions
  {
    keywords: ["robotics", "robot", "automation", "rpa", "uipath", "n8n", "ros"],
    phrases: ["robotics projects", "automation projects"],
    answer: {
      text: "Sai specializes in Robotics & Automation with hands-on projects including PROJECT ATLAS (6-axis arm IK, collision-free Dijkstra planning, 34.4% faster execution) and a LinkedIn AI Automation Engine on Make.com with HITL approval. He is also an Automation Anywhere Certified Essentials Automation Professional.",
      links: [
        {
          label: "Robotics CV",
          href: "/cv-robotics.pdf",
          download: "Naga_Venkata_Sai_Resume_Robotics.pdf",
        },
        { label: "View Projects", href: "#projects" },
      ],
      suggestions: ["Project Atlas", "LinkedIn automation", "Certifications"],
      action: { scrollTo: "projects", projectCategory: "robotics-projects" },
    },
    priority: 6,
  },
  {
    keywords: ["ai", "ml", "aiml", "machine", "learning", "deep", "nlp", "llm", "vision", "genai"],
    phrases: ["ai/ml", "ai ml", "machine learning", "deep learning", "computer vision"],
    answer: {
      text: "Sai has 5+ AI/ML projects spanning Computer Vision (Wood Defect Detection with MobileNetV3-Large, Plant Health CNN), NLP (News Summarizer with BART), GenAI (Crackly with GPT-4o/Gemini/Whisper), and forecasting (Climate Risk Dashboard, Mood-Based Songs). He also interned in NLP at Algo Tutor Academy.",
      links: [
        {
          label: "AI/ML CV",
          href: "/cv-aiml.pdf",
          download: "Naga_Venkata_Sai_Resume_AIML.pdf",
        },
        { label: "View Projects", href: "#projects" },
      ],
      suggestions: ["Wood Defect Detection", "Experience", "Certifications"],
      action: { scrollTo: "projects", projectCategory: "ai-ml-projects" },
    },
    priority: 5,
  },
  {
    keywords: ["web", "frontend", "fullstack", "full-stack", "react", "nextjs", "next.js", "supabase"],
    phrases: ["web projects", "full stack"],
    answer: {
      text: "In Web / Full Stack, Sai built Crackly (Next.js 15, React 19, FastAPI, Supabase, AI voice interviews) and Fieldnote (React 19, TypeScript, Vite, Tailwind CSS v4 product home page).",
      links: [
        { label: "Crackly Live", href: "https://crackly-woad.vercel.app" },
        { label: "Fieldnote Live", href: "https://acdy-on-frontend-assessment.vercel.app" },
      ],
      suggestions: ["Skills", "Systems projects", "Contact"],
      action: { scrollTo: "projects", projectCategory: "web-projects" },
    },
    priority: 6,
  },
  {
    keywords: ["project", "projects", "portfolio", "work", "built", "build", "builds", "github", "repo", "repos"],
    phrases: ["tell me about your projects", "tell me about his project", "explain his projects", "explain project", "show projects", "what have you built", "what did he build"],
    answer: {
      text: "Sai has 13 projects across 4 categories:\n• Robotics & Automation (2): Project Atlas, LinkedIn AI Automation\n• AI/ML (5): Wood Defect Sorting, News Summarizer, Plant Health, Climate Risk, Telugu Songs\n• Web / Full Stack (2): Crackly, Fieldnote\n• C++ / Java / Python (4): Sol MQTT Broker, Smart Delivery, Supply Chain Analytics, PII Redaction",
      links: [
        { label: "Jump to Projects", href: "#projects" },
        { label: "GitHub Profile", href: GITHUB },
      ],
      suggestions: ["Project Atlas", "Crackly", "MQTT Broker", "Wood Defect Detection"],
      action: { scrollTo: "projects", projectCategory: "robotics-projects" },
    },
    priority: 4,
  },
  {
    keywords: ["skill", "skills", "stack", "tech", "languages", "tools", "frameworks", "python", "java", "cpp", "c++", "golang", "sql", "docker", "aws"],
    phrases: ["tech stack", "programming languages", "what skills"],
    answer: {
      text: "Core stack:\n• Languages: C++, C, Java 8+, Python 3, SQL, MongoDB, Golang\n• AI/ML: PyTorch, TensorFlow, scikit-learn, FastAPI, Flask, Streamlit, spaCy, NLTK\n• Cloud/DevOps: AWS, Docker, Kubernetes, CI/CD, GitHub Actions, Vercel\n• Automation: Automation Anywhere, RPA, n8n, UiPath, Make.com",
      links: [{ label: "View Skills", href: "#skills" }],
      suggestions: ["Certifications", "DSA & achievements", "Resume"],
      action: { scrollTo: "skills" },
    },
    priority: 5,
  },
  {
    keywords: ["experience", "intern", "internship", "company", "algo", "tutor", "work"],
    phrases: ["work experience", "past experience"],
    answer: {
      text: "AI-Powered NLP Intern — Algo Tutor Academy (Jun 2025 – Aug 2025). Worked on preprocessing, classical ML, RNN/LSTM/Transformer models, and fine-tuning BERT & GPT for sentiment analysis, chatbots, and summarization — achieving up to 89% accuracy.",
      links: [{ label: "View Experience", href: "#experience" }],
      suggestions: ["Certifications", "Projects", "Why hire Sai?"],
      action: { scrollTo: "experience" },
    },
    priority: 6,
  },
  {
    keywords: ["certificate", "certificates", "certification", "certifications", "oracle", "ibm", "coursera", "oci", "freecodecamp"],
    phrases: ["what certifications", "agentic ai"],
    answer: {
      text: "Sai holds 11 verified certifications, including:\n• IBM · Coursera — Building AI Agents & Agentic Workflows (2026)\n• Oracle — Agentic AI Foundations Associate (2026)\n• Oracle — OCI 2025 AI Foundations Associate (2026)\n• IBM · Coursera — Intro to Software Engineering (2026)\n• Automation Anywhere — Certified Essentials Automation Professional (2025)",
      links: [{ label: "View Certifications", href: "#certifications" }],
      suggestions: ["Skills", "Experience", "Download resume"],
      action: { scrollTo: "certifications" },
    },
    priority: 6,
  },
  {
    keywords: ["education", "college", "university", "lpu", "cgpa", "gpa", "degree", "btech", "b.tech", "school", "graduate", "graduation", "2027"],
    phrases: ["lovely professional"],
    answer: {
      text: "B.Tech in Computer Science & Engineering (AI & ML) at Lovely Professional University (Aug 2023 – Present), CGPA: 8.02. Previously: Higher Secondary 78.4% (2021–2023) and Secondary 99.9% (2020–2021) in Vijayawada.",
      links: [{ label: "View Academics", href: "#academics" }],
      suggestions: ["DSA & achievements", "Experience", "Availability"],
      action: { scrollTo: "academics" },
    },
    priority: 6,
  },
  {
    keywords: ["dsa", "leetcode", "hackerrank", "geeksforgeeks", "gfg", "kaggle", "achievement", "achievements", "badge", "badges", "competitive", "500"],
    phrases: ["problem solving", "coding profiles"],
    answer: {
      text: "Sai has solved 500+ DSA problems across LeetCode, GeeksforGeeks, and HackerRank, earned HackerRank Gold Badges in Python, Problem Solving, and C++, and holds 5-star C++ & 4-star Python/C ratings.",
      links: [
        { label: "LeetCode", href: "https://leetcode.com/u/Naga_Venkata_Sai/" },
        { label: "HackerRank", href: "https://www.hackerrank.com/profile/nagavenkatasaip1" },
      ],
      suggestions: ["Projects", "Skills", "Contact"],
      action: { scrollTo: "activity" },
    },
    priority: 6,
  },
  {
    keywords: ["video", "intro", "demo", "pitch", "watch"],
    phrases: ["video portfolio", "video resume", "intro video"],
    answer: {
      text: "You can watch Sai's Video Portfolio directly on Google Drive for a quick visual walkthrough of his background and work.",
      links: [
        {
          label: "Watch Video Portfolio",
          href: "https://drive.google.com/file/d/1SFNJbVUM0eo1OreCMr3veQY7eZYIgLA0/view?usp=sharing",
        },
      ],
      suggestions: ["Download resume", "Projects", "Contact"],
    },
    priority: 8,
  },
  {
    keywords: ["resume", "cv", "pdf", "download"],
    phrases: ["download resume", "robotics cv", "aiml cv", "ai/ml cv"],
    answer: {
      text: "You can download Sai's latest tailored resumes directly here:",
      links: [
        {
          label: "Robotics CV (PDF)",
          href: "/cv-robotics.pdf",
          download: "Naga_Venkata_Sai_Resume_Robotics.pdf",
        },
        {
          label: "AI / ML CV (PDF)",
          href: "/cv-aiml.pdf",
          download: "Naga_Venkata_Sai_Resume_AIML.pdf",
        },
      ],
      suggestions: ["Why hire Sai?", "Contact", "Skills"],
      action: { openCV: true },
    },
    priority: 7,
  },
  {
    keywords: ["contact", "email", "phone", "call", "reach", "mail", "linkedin", "number", "mobile"],
    phrases: ["how to contact", "get in touch", "reach out"],
    answer: {
      text: `You can reach Naga Venkata Sai Potluri at:\n• Email: ${EMAIL}\n• Phone: +91 9346138559\n• Location: India`,
      links: [
        { label: "Send Email", href: `mailto:${EMAIL}` },
        { label: "LinkedIn", href: LINKEDIN },
        { label: "Contact Form", href: "#contact" },
      ],
      suggestions: ["Download resume", "Availability", "Why hire Sai?"],
      action: { scrollTo: "contact" },
    },
    priority: 7,
  },
  {
    keywords: ["hire", "why", "strength", "strengths", "fit", "standout", "about", "who", "sai", "naga", "role", "roles", "available", "availability", "open", "relocate", "job", "opportunity", "opportunities"],
    phrases: ["why should i hire", "tell me about", "who is", "open to"],
    answer: {
      text: "Naga Venkata Sai Potluri is a B.Tech CSE (AI & ML) student (CGPA 8.02, Class of 2027) open to Robotics, Automation, AI/ML, and Software Engineering roles. He pairs strong CS fundamentals (500+ DSA, C++/Java/Python systems) with shipped projects across robotics motion planning, computer vision, agentic AI, and full-stack apps.",
      links: [
        {
          label: "Robotics CV",
          href: "/cv-robotics.pdf",
          download: "Naga_Venkata_Sai_Resume_Robotics.pdf",
        },
        {
          label: "AI / ML CV",
          href: "/cv-aiml.pdf",
          download: "Naga_Venkata_Sai_Resume_AIML.pdf",
        },
      ],
      suggestions: ["Robotics projects", "AI/ML projects", "Certifications", "Contact"],
      action: { scrollTo: "about" },
    },
    priority: 3,
  },
];

export const INITIAL_SUGGESTIONS = [
  "Why hire Sai?",
  "Robotics projects",
  "AI/ML stack",
  "Resume",
];

export function getRecruiterAnswer(query: string): BotAnswer {
  const normalized = query.toLowerCase().trim();
  if (!normalized) {
    return {
      text: "Ask me anything about Sai's projects, skills, certifications, experience, education, or contact details.",
      suggestions: INITIAL_SUGGESTIONS,
    };
  }

  const words = new Set(normalized.replace(/[^a-z0-9+.#/\s-]/g, " ").split(/\s+/).filter(Boolean));

  let bestScore = 0;
  let bestEntry: KnowledgeEntry | null = null;

  for (const entry of KNOWLEDGE) {
    let score = 0;
    const isSpecific = (entry.priority ?? 0) >= 9;
    if (entry.phrases) {
      for (const phrase of entry.phrases) {
        if (normalized.includes(phrase)) {
          // Generic intro phrases ("tell me about") should yield to specific project/entity names
          const isGenericIntro = phrase === "tell me about" || phrase === "who is";
          score += isGenericIntro ? 6 : 10 + (entry.priority ?? 0);
        }
      }
    }
    for (const kw of entry.keywords) {
      if (words.has(kw)) {
        score += (isSpecific ? 12 : 4) + (entry.priority ?? 0) * 0.4;
      } else if (kw.length >= 4 && normalized.includes(kw)) {
        score += (isSpecific ? 6 : 2.5) + (entry.priority ?? 0) * 0.25;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore >= 2.5) {
    return bestEntry.answer;
  }

  return {
    text: `I don't have details on that yet, so I don't want to guess! For specifics, feel free to email Sai at ${EMAIL} or ask about his projects, skills, certifications, experience, education, or resumes.`,
    links: [
      { label: "Email Sai", href: `mailto:${EMAIL}` },
      { label: "LinkedIn", href: LINKEDIN },
    ],
    suggestions: ["Projects", "Skills", "Certifications", "Download resume"],
  };
}
