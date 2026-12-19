export interface PipelineStep {
  title: string;
  subtitle: string;
  log: string;
  level?: "info" | "ok" | "warn";
}

export interface ProjectPipelineConfig {
  projectName: string;
  category: string;
  icon: string;
  outcome: string;
  steps: PipelineStep[];
  hitl?: {
    gateIndex: number;
    approvalId: string;
    promptTitle: string;
    previewText: string;
    approveLog: string;
    rejectLog: string;
    duplicateLog: string;
  };
  github?: string;
  demo?: string;
}

const GITHUB = "https://github.com/Potluri-Naga-Venkata-Sai";

export const PROJECT_PIPELINES: Record<string, ProjectPipelineConfig> = {
  "Project Atlas — Autonomous 6-Axis Robot Controller": {
    projectName: "Project Atlas — Autonomous 6-Axis Robot Controller",
    category: "Robotics & Automation",
    icon: "🤖",
    outcome: "34.4% faster execution · 9.1% less joint movement · L1 & L2 passed",
    github: `${GITHUB}/Naga_Venkata_Sai-s_Project_Atlas`,
    steps: [
      {
        title: "Scan Workcell",
        subtitle: "Read poses & obstacles",
        log: "Scanned 3D workcell; dynamic object EM-01 pose read with ±10mm noise.",
      },
      {
        title: "Solve IK",
        subtitle: "Hover & grasp joints",
        log: "Computed 6-axis inverse kinematics solutions for hover, grasp & place.",
      },
      {
        title: "Collision Check",
        subtitle: "Swept segment test",
        log: "Direct joint segment blocked by obstacle — invoking detour planner.",
        level: "warn",
      },
      {
        title: "Dijkstra 3D Grid",
        subtitle: "Shortest safe path",
        log: "Built deterministic 3D waypoint graph; optimal path found & shortcutted.",
        level: "ok",
      },
      {
        title: "Grasp & Slip Retry",
        subtitle: "Closed-loop gripper",
        log: "Gripper closed; inspectGripper() confirmed secure hold (slip-safe).",
        level: "ok",
      },
      {
        title: "Place & Validate",
        subtitle: "Release & retract",
        log: "Part placed cleanly at Station B. Mission validated (-34.4% sim time).",
        level: "ok",
      },
    ],
  },

  "LinkedIn AI Automation Engine": {
    projectName: "LinkedIn AI Automation Engine",
    category: "Robotics & Automation",
    icon: "⚙️",
    outcome: "Zero accidental double posts · 100% Human-in-the-Loop control",
    github: `${GITHUB}/LinkedIn-AI-Automation`,
    hitl: {
      gateIndex: 4,
      approvalId: "LI-2026-1219-042",
      promptTitle: "Industrial Cobots Cut Pick-and-Place Errors by 38%",
      previewText:
        "Autonomous pick-and-place is moving beyond hard-coded scripts.\n• Dynamic obstacle checks cut collision halts\n• Closed-loop slip recovery boosts throughput\n• HITL gates keep publishing safe",
      approveLog: "Webhook received APPROVE — published & locked LI-2026-1219-042.",
      rejectLog: "Webhook received REJECT — execution terminated safely.",
      duplicateLog: "Duplicate approval key LI-2026-1219-042 blocked by Data Store.",
    },
    steps: [
      {
        title: "Schedule Trigger",
        subtitle: "Weekdays · 9:00 AM",
        log: "Scenario 1 triggered for daily topic: Robotics & AI.",
      },
      {
        title: "NewsAPI Fetch",
        subtitle: "Pull fresh articles",
        log: "Fetched 12 candidate industry articles via NewsAPI.",
      },
      {
        title: "Gemini Ranker",
        subtitle: "Score top source",
        log: "Google Gemini ranked top article 9.2/10 for relevance & novelty.",
        level: "ok",
      },
      {
        title: "AI Ghostwriter",
        subtitle: "Draft post + ID",
        log: "Generated LinkedIn draft with hook, insights & ID LI-2026-1219-042.",
      },
      {
        title: "HITL Email Gate",
        subtitle: "Approve / Reject",
        log: "Paused at HITL email gate — awaiting human decision.",
        level: "warn",
      },
      {
        title: "Data Store & Post",
        subtitle: "Dedupe + Publish",
        log: "Checked Data Store idempotency key & published to LinkedIn.",
        level: "ok",
      },
    ],
  },

  "News Article Summarizer": {
    projectName: "News Article Summarizer",
    category: "AI / ML",
    icon: "📰",
    outcome: "+35% coherence · -40% parsing errors · 88% ROUGE/coherence",
    github: `${GITHUB}/News_Article_Summarizer`,
    demo: "https://news-article-summarizer-gd37.onrender.com",
    steps: [
      {
        title: "URL Input",
        subtitle: "Validate article link",
        log: "Received news URL and checked HTTP response headers.",
      },
      {
        title: "Web Extraction",
        subtitle: "BeautifulSoup + newspaper3k",
        log: "Stripped ads/nav boilerplate; extracted clean article body.",
      },
      {
        title: "Chunk & Normalize",
        subtitle: "Preserve context",
        log: "Normalized text and split into token-safe chunks (-40% parse errors).",
      },
      {
        title: "BART Inference",
        subtitle: "Hugging Face model",
        log: "Generated abstractive summary via Transformer pipeline.",
        level: "ok",
      },
      {
        title: "Summary UI",
        subtitle: "Flask / Streamlit",
        log: "Delivered concise summary to user (88% ROUGE/coherence score).",
        level: "ok",
      },
    ],
  },

  "Mood-Based Telugu Songs Recommendation": {
    projectName: "Mood-Based Telugu Songs Recommendation",
    category: "AI / ML",
    icon: "🎵",
    outcome: "Personalized emotion-matched Telugu playlists via interactive UI",
    github: `${GITHUB}/Mood-based-Telugu-Songs-Suggestion`,
    demo: "http://mood-based-telugu-songs-suggestion-fdawohzkelrctwjjbk8xkz.streamlit.app/",
    steps: [
      {
        title: "Mood Input",
        subtitle: "Emotion & preference",
        log: "Captured user's selected mood and listening preference.",
      },
      {
        title: "Data Processing",
        subtitle: "Pandas cleanup",
        log: "Loaded Telugu track catalog & normalized audio/mood features.",
      },
      {
        title: "ML Classification",
        subtitle: "Match emotion bucket",
        log: "Classified mood profile with scikit-learn pipeline.",
        level: "ok",
      },
      {
        title: "Rank Tracks",
        subtitle: "Filter top matches",
        log: "Scored & sorted top personalized Telugu recommendations.",
      },
      {
        title: "Streamlit Output",
        subtitle: "Interactive playlist",
        log: "Displayed curated mood-based song list in Streamlit UI.",
        level: "ok",
      },
    ],
  },

  "Climate Risk Dashboard": {
    projectName: "Climate Risk Dashboard",
    category: "AI / ML",
    icon: "🌍",
    outcome: "Real-time weather anomalies + sentiment + AI risk insights",
    github: `${GITHUB}/Climate_Risk_Dashboard_Project`,
    steps: [
      {
        title: "Live API Fetch",
        subtitle: "Open-Meteo + RSS",
        log: "Pulled live temperature/weather series & climate news RSS.",
      },
      {
        title: "Trend Analysis",
        subtitle: "Pandas anomalies",
        log: "Computed anomalies, CO₂ trends & extreme weather indicators.",
      },
      {
        title: "Sentiment Score",
        subtitle: "TextBlob NLP",
        log: "Classified live news feeds (Positive / Neutral / Negative).",
      },
      {
        title: "Forecasting",
        subtitle: "Risk indicators",
        log: "Generated ML risk forecasts and Plotly interactive series.",
        level: "ok",
      },
      {
        title: "AI Briefings",
        subtitle: "Groq LLaMA 3 UI",
        log: "Served interactive climate dashboard with AI risk commentary.",
        level: "ok",
      },
    ],
  },

  "AI Plant Health Detection": {
    projectName: "AI Plant Health Detection",
    category: "AI / ML",
    icon: "🌱",
    outcome: "Early crop leaf disease classification via scalable CNN",
    github: `${GITHUB}/AI-driven-Plant-health-detection`,
    steps: [
      {
        title: "Leaf Upload",
        subtitle: "Input crop image",
        log: "Received leaf image for health inspection.",
      },
      {
        title: "OpenCV Prep",
        subtitle: "Resize & normalize",
        log: "Resized tensor, normalized pixel range & reduced background noise.",
      },
      {
        title: "CNN Inference",
        subtitle: "TensorFlow model",
        log: "Extracted spatial lesion features through convolutional layers.",
      },
      {
        title: "Classify Disease",
        subtitle: "Softmax probabilities",
        log: "Predicted top leaf disease category with confidence score.",
        level: "ok",
      },
      {
        title: "Health Report",
        subtitle: "Actionable output",
        log: "Returned early-detection result to assist farmer intervention.",
        level: "ok",
      },
    ],
  },

  "Wood Knot & Decay Defect Detection System": {
    projectName: "Wood Knot & Decay Defect Detection System",
    category: "AI / ML",
    icon: "🪵",
    outcome: "Real-time 5-class timber defect sorting & grading chart",
    github: `${GITHUB}/wood_knot_defect_detection_system`,
    steps: [
      {
        title: "Image Upload",
        subtitle: "Drag-drop or sample",
        log: "Uploaded timber surface photo via responsive web dashboard.",
      },
      {
        title: "FastAPI /predict",
        subtitle: "Validate & resize",
        log: "Received multipart image; resized tensor to 224×224.",
      },
      {
        title: "MobileNetV3-Large",
        subtitle: "PyTorch inference",
        log: "Ran transfer-learned classifier across 5 industrial defect classes.",
        level: "ok",
      },
      {
        title: "Score & Latency",
        subtitle: "JSON payload",
        log: "Returned top defect, confidence, 5 probabilities & latency (~45ms).",
      },
      {
        title: "Chart.js Dashboard",
        subtitle: "Grade & handle",
        log: "Rendered probability bar chart, gauge & lumber grading advice.",
        level: "ok",
      },
    ],
  },

  "Crackly — AI Interview Preparation Platform": {
    projectName: "Crackly — AI Interview Preparation Platform",
    category: "Web / Full Stack",
    icon: "🚀",
    outcome: "10+ tracks · Voice-to-voice AI interviews · Cross-device sync",
    github: `${GITHUB}/Crackly`,
    demo: "https://crackly-woad.vercel.app",
    steps: [
      {
        title: "Auth & Resume",
        subtitle: "Supabase + PDF",
        log: "Candidate authenticated via Supabase & uploaded PDF resume.",
      },
      {
        title: "Parse & Track Gen",
        subtitle: "PyPDF + LLMs",
        log: "FastAPI parsed resume; generated custom tracks (DSA/SQL/SysDesign).",
      },
      {
        title: "Voice Mock Loop",
        subtitle: "Whisper + PlayHT",
        log: "Conducted voice-to-voice AI interview with live follow-ups.",
        level: "ok",
      },
      {
        title: "Code Evaluation",
        subtitle: "Monaco + MediaPipe",
        log: "Evaluated coding submission for complexity, correctness & edge cases.",
      },
      {
        title: "Cloud Sync",
        subtitle: "Supabase + Recharts",
        log: "Synced submission history & updated progress analytics dashboard.",
        level: "ok",
      },
    ],
  },

  "Fieldnote — Product Home Page": {
    projectName: "Fieldnote — Product Home Page",
    category: "Web / Full Stack",
    icon: "🎙️",
    outcome: "Fast static Vite SPA with custom dark/light CSS variable system",
    github: `${GITHUB}/AcdyOn-Frontend-Assessment`,
    demo: "https://acdy-on-frontend-assessment.vercel.app",
    steps: [
      {
        title: "Theme Tokens",
        subtitle: "CSS variables",
        log: "Initialized custom dark/light tokens (--canvas, --accent, --border).",
      },
      {
        title: "Layout & Grid",
        subtitle: "Hero + CSS grid",
        log: "Mounted responsive header pill, grid background & radial glow orbs.",
      },
      {
        title: "Demo Preview",
        subtitle: "Interactive UI",
        log: "Rendered local-first transcript-to-insight product preview card.",
        level: "ok",
      },
      {
        title: "Floating Dock",
        subtitle: "Glass navigation",
        log: "Activated theme toggle and glassmorphic floating bottom dock.",
      },
      {
        title: "Static Bundle",
        subtitle: "Vite + Vercel",
        log: "Compiled lightweight SPA bundle deployed to Vercel.",
        level: "ok",
      },
    ],
  },

  "Smart Delivery System": {
    projectName: "Smart Delivery System",
    category: "Language-Based (Java)",
    icon: "🚚",
    outcome: "Enterprise Model-DAO-Service logistics app with Dijkstra & LRU",
    github: `${GITHUB}/Smart_Delivery_System`,
    steps: [
      {
        title: "Auth & Role Gate",
        subtitle: "Employee / User",
        log: "Verified credentials & loaded role-based permissions.",
      },
      {
        title: "Warehouse Check",
        subtitle: "Capacity & stock",
        log: "Checked source/destination warehouse capacity & inventory levels.",
      },
      {
        title: "Dijkstra Routing",
        subtitle: "Shortest path",
        log: "Calculated optimal delivery route & dynamic shipping cost.",
        level: "ok",
      },
      {
        title: "DAO + LRU Cache",
        subtitle: "MySQL JDBC pool",
        log: "Persisted shipment via pooled JDBC; cached hot lookup in LRU.",
      },
      {
        title: "Assign & Alert",
        subtitle: "Multithreaded",
        log: "Assigned courier & dispatched customer notification asynchronously.",
        level: "ok",
      },
    ],
  },

  "Sol — C++ MQTT Broker": {
    projectName: "Sol — C++ MQTT Broker",
    category: "Language-Based (C++)",
    icon: "📡",
    outcome: "Zero-thread kqueue event loop · Trie wildcard routing (+ / #)",
    github: `${GITHUB}/MQTT-Broker`,
    steps: [
      {
        title: "kqueue Accept",
        subtitle: "Non-blocking I/O",
        log: "Kernel notified EVFILT_READ; accepted client without spawning threads.",
      },
      {
        title: "State Machine",
        subtitle: "HEADER → LEN → DATA",
        log: "Reassembled fragmented TCP stream across EAGAIN read cycles.",
      },
      {
        title: "Packet Unpack",
        subtitle: "Binary MQTT v3.1.1",
        log: "Deserialized raw bytes into structured union mqtt_packet.",
        level: "ok",
      },
      {
        title: "Trie Routing",
        subtitle: "Wildcard + and #",
        log: "Walked prefix Trie for 'home/sensors/#' — matched subscribers.",
        level: "ok",
      },
      {
        title: "Async Flush",
        subtitle: "EVFILT_WRITE",
        log: "Queued outbound packets & flushed to Mosquitto subscribers.",
        level: "ok",
      },
    ],
  },

  "End-to-End Supply Chain Analytics": {
    projectName: "End-to-End Supply Chain Analytics",
    category: "Language-Based (Python / SQL)",
    icon: "📊",
    outcome: "96,069+ clean 3NF rows · 30 SQL queries · Power BI 40+ DAX",
    github: `${GITHUB}/End-to-End-Supply-Chain-Analytics`,
    steps: [
      {
        title: "Python ETL",
        subtitle: "Validate & normalize",
        log: "Cleaned types, normalized dates & checked referential integrity.",
      },
      {
        title: "3NF Warehouse",
        subtitle: "10 relational tables",
        log: "Loaded 96,069+ records into DuckDB / SQL Server schema.",
      },
      {
        title: "30 SQL Queries",
        subtitle: "CTEs & windows",
        log: "Computed Pareto ABC tiers, dead stock (>180d) & OTIF metrics.",
        level: "ok",
      },
      {
        title: "Chart.js Web UI",
        subtitle: "Executive view",
        log: "Rendered responsive KPI cards & supplier variance charts.",
      },
      {
        title: "Power BI Model",
        subtitle: "40+ DAX measures",
        log: "Synced BI model for procurement & inventory decision support.",
        level: "ok",
      },
    ],
  },

  "PII Redaction Tool": {
    projectName: "PII Redaction Tool",
    category: "Language-Based (Python)",
    icon: "🛡️",
    outcome: "75.0% precision on Red Herring Prospectus · Layout preserved",
    github: `${GITHUB}/pii-redaction-tool`,
    steps: [
      {
        title: "DOCX Ingestion",
        subtitle: "python-docx load",
        log: "Opened financial filing preserving styles, sections & tables.",
      },
      {
        title: "Deep Scan",
        subtitle: "Body + table cells",
        log: "Iterated recursively across paragraphs and nested table cells.",
      },
      {
        title: "Hybrid Detect",
        subtitle: "Presidio + regex",
        log: "Detected PERSON/EMAIL/PHONE (spaCy NER) + IN_PAN, IN_AADHAAR, IN_CIN.",
        level: "ok",
      },
      {
        title: "Reverse Replace",
        subtitle: "Faker (en_IN)",
        log: "Sorted spans high-to-low index & swapped synthetic Indian entities.",
      },
      {
        title: "Save Clean DOCX",
        subtitle: "75.0% precision",
        log: "Exported anonymized Red Herring Prospectus with layout intact.",
        level: "ok",
      },
    ],
  },
};
