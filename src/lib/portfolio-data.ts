export const profile = {
  name: "Nirajan Banjade",
  title: "Software Engineer & CS Student",
  summary: ` I’m Nirajan, a Computer Science senior at Texas State University and an AI/Software Engineering intern at Oak Ridge National Laboratory.

I build AI and software systems focused on retrieval-augmented generation, LLM evaluation, data engineering, backend development, distributed computing, and performance optimization.

I’m interested in applied AI, agentic systems, AI infrastructure, backend engineering, technical product management, and building reliable, scalable systems that help AI models access better context.`,
  phone: "720-953-9511",
  email: "nirajanbanjade321@gmail.com",
  linkedin: "https://www.linkedin.com/",
  github: "https://github.com/",
  imageUrl: "https://lh3.googleusercontent.com/d/1j2Aj-AKelj4gQKHBC66Q8CXtm67KIcG2",
  resumeUrl: "https://drive.google.com/file/d/1f7LQbNkm33xbAWifuK7oipPlS02I-grd/view?usp=sharing",
};

export const education = {
  school: "Texas State University",
  degree: "B.S. Computer Science",
  gpa: "3.91 / 4.0",
  dates: "2023 — 2026",
  coursework: [
    "Data Structures & Algorithms",
    "Software Engineering",
    "Applied Statistics",
    "Distributed Systems",
    "Computer Vision",
    "Probability and Statistics",
  ],
  achievements: [
    "Bronze Medal — ICPC Programming Contest Texas–Mexico (2023–2024)",
    "Academic Excellence Award (2025 & 2026)",
    "Student Government Scholar (2024, 2026)",
    "Dean's List — every semester",
    "President's List — every year",
  ],
};

export const experience = [
  {
    org: "Oak Ridge National Laboratory",
    location: "Tennessee",
    role: "Software Engineering and Automation Intern",
    dates: "May 2026 — Present",
    stack: ["Python", "RAG", "Vector DBs", "LLMs", "Slurm", "CUDA", "Linux", "CrewAI"],
    bullets: [
      "Developed a hierarchical software platform connecting 132 technical documents, sections, figures, tables, captions, and generated knowledge pages through traceable parent–child relationships.",
      "Implemented a multi-stage query workflow using vector search, metadata-based routing, reranking, fallback logic, and semantic deduplication to deliver relevant source evidence within defined system constraints.",
      "Built an automated testing and validation pipeline using CrewAI that generated and evaluated 276 test cases; improved answer quality by 13.1% Token F1 and 20.4% BLEU vs. the existing system.",
    ],
  },
  {
    org: "Texas State University — PerfML Lab",
    location: "San Marcos, TX",
    role: "Software Engineering Research Assistant",
    dates: "May 2024 — Apr 2026",
    stack: ["Python", "MPI", "PyTorch", "Transformers", "vLLM", "PEFT/LoRA", "Slurm", "CUDA"],
    bullets: [
      "Designed a distributed document-processing application using Python and MPI, improving throughput by 12× across multi-node computing environments.",
      "Built an automated data workflow covering acquisition, extraction, preprocessing, deduplication, validation, and structured output for 1.2M+ records.",
      "Debugged application behavior across Linux and HPC environments, identifying bottlenecks and improving system reliability and execution time.",
    ],
  },
  {
    org: "Texas State University",
    location: "San Marcos, TX",
    role: "Undergraduate Instructional Assistant — Computing Systems Fundamentals",
    dates: "Sep 2025 — Apr 2026",
    stack: ["CPU Scheduling", "Memory Management", "Debugging"],
    bullets: [
      "Led weekly recitations for 130+ students on CPU scheduling, memory management, and system-level debugging, adapting technical communication for varied experience levels.",
    ],
  },
  {
    org: "Texas State University",
    location: "San Marcos, TX",
    role: "Teaching Assistant — Calculus-based Mechanics Lab",
    dates: "Jan 2023 — May 2024",
    stack: ["Python", "Simulation", "Mentorship"],
    bullets: [
      "Built user-centric Python simulations translating complex physics concepts for 90+ students, achieving a 100% pass rate through individualized mentorship.",
    ],
  },
];

export const skillGroups = [
  {
    name: "Programming Languages",
    skills: ["Python", "C/C++", "C#", "Java", "JavaScript", "SQL", "HTML/CSS"],
  },

  {
    name: "Software Development & Frameworks",
    skills: [
      "Node.js",
      "Express.js",
      "React.js",
      "React Native",
      "REST APIs",
      "Backend Development",
      "System Integration",
      "Workflow Development",
    ],
  },

  {
    name: "Databases & Data Management",
    skills: [
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Supabase",
      "Cloudflare D1",
      "Database Design",
      "Query Development",
    ],
  },

  {
    name: "Cloud, DevOps & Development Tools",
    skills: [
      "AWS (EC2, S3, Lambda)",
      "Cloudflare Workers",
      "Cloudflare Durable Objects",
      "Cloudflare Queues",
      "Cloudflare Turnstile",
      "Docker",
      "Kubernetes",
      "CI/CD",
      "Git",
      "GitHub",
      "Linux",
      "Postman",
      "Jira",
      "Agile/Scrum",
    ],
  },

  {
    name: "Systems & Data Engineering",
    skills: [
      "Distributed Systems",
      "MPI",
      "Parallel Processing",
      "Kafka",
      "Spark",
      "Event-Driven Data Pipelines",
      "Multi-Node and Multi-GPU Computing",
      "Slurm"
    ],
  },

  {
    name: "AI/ML & LLM Infrastructure",
    skills: [
      "Retrieval-Augmented Generation (RAG)",
      "LLM Fine-Tuning (PEFT, LoRA/QLoRA)",
      "vLLM",
      "Agentic Workflows (CrewAI, n8n)",
      "LLM Evals",
      "Vector Databases",
    ],
  },
];

export const interests = [
  "Distributed Systems",
  "ML Infrastructure",
  "High-Performance Computing",
  "Developer Tooling",
  "Open Source",
  "Competitive Programming",
];
export const projects = [

{
  name: "BlockShield",
  tagline: "Serverless API Security Gateway",
  purpose:
    "Built to protect public APIs and backend services by authenticating, validating, rate-limiting, and monitoring requests at Cloudflare’s edge.",
  stack: ["Cloudflare Workers", "JavaScript", "D1", "Queues", "Durable Objects", "Turnstile"],
  features: [
    "Protects APIs with API-key authentication, HMAC-SHA256 request signing, timestamp validation, bot protection, and distributed rate limiting.",
    "Provides scalable edge security with asynchronous event logging and serverless data persistence.",
  ],
  codeUrl: "https://github.com/NirajanBanjade/BlockShield",
},
{
  name: "Credit Card Fraud Detection",
  tagline: "Machine Learning-Based Fraud Analysis",
  purpose:
    "Built to identify fraudulent credit card transactions by analyzing transaction patterns and comparing supervised and unsupervised machine-learning models.",
  stack: ["Python", "Pandas", "Scikit-learn", "Matplotlib", "Seaborn", "Jupyter Notebook"],
  features: [
    "Detects fraudulent transactions using Isolation Forest, Local Outlier Factor, One-Class SVM, and a class-balanced Random Forest classifier.",
    "Provides transaction preprocessing, exploratory visualizations, correlation analysis, and model evaluation through confusion matrices and classification reports.",
  ],
  codeUrl: "https://github.com/NirajanBanjade/credit_card_fraud_detection",
},
  {
    name: "Agentic Dataset Generator",
    tagline: "Large-Scale Academic Data Generation",
    purpose:
      "Built for students and researchers who need to generate large, structured datasets from academic papers in a specified output format.",
    stack: ["Python", "LLMs", "vLLM", "MPI", "JSONL", "Linux"],
    features: [
      "Open-source pipeline that converts large collections of academic papers into configurable, structured training datasets.",
      "Uses distributed processing and LLM-based generation to produce instruction, answer, context, keyword, and source fields at scale.",
    ],
    codeUrl: "Not published yet",
  },
  {
    name: "ClosR",
    tagline: "Private Apartment Community Platform",
    purpose:
      "Built for apartment residents and property administrators to communicate securely within verified, building-specific communities.",
    stack: ["React Native", "Node.js", "Express.js", "PostgreSQL", "Redis", "Socket.IO"],
    features: [
      "Secure invite-only access using apartment codes, email verification, JWT authentication, and bcrypt.",
      "Role-based admin tools for managing residents, community spaces, invite codes, and building announcements.",
    ],
    codeUrl: "https://github.com/shibbirTXST/4398_closR",
  },
  {
    name: "BookHive",
    tagline: "Community for Book Discussions",
    purpose:
      "Built for readers who want to discover books, join interest-based reading groups, and participate in meaningful community discussions.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    features: [
      "Interest-based reading groups where users can discuss books, share opinions, and engage with other readers.",
      "Secure group permissions and an optimized MongoDB model supporting user profiles, discussions, and growing communities.",
    ],
    codeUrl: "https://github.com/NirajanBanjade/Bookhive",
  },
  {
    name: "Morse Code Decoder",
    tagline: "Vision-Based Signal Decoder",
    purpose:
      "Built for emergency situation and defense purpose, for decoding morse code.",
    stack: ["Python", "OpenCV", "Computer Vision", "NumPy"],
    features: [
      "Adaptive timing and dynamic thresholding for accurate dot-and-dash detection under changing lighting conditions.",
      "Automatic region-of-interest detection supporting both real-time webcam streams and offline video processing.",
    ],
    codeUrl: "https://github.com/NirajanBanjade/Morse_code_Comp_vision",
  },
  {
    name: "Real-Time Yelp Analytics",
    tagline: "Streaming Review Intelligence",
    purpose:
      "Built for analysts and businesses that need to explore customer reviews, identify trends, and detect unusual activity in real time.",
    stack: ["Apache Kafka", "Apache Spark", "Python", "MongoDB", "Elasticsearch", "Kibana"],
    features: [
      "Real-time streaming pipeline that processes large Yelp datasets and stores searchable review data across MongoDB and Elasticsearch.",
      "Interactive dashboards and automated anomaly detection for monitoring ratings, activity patterns, and operational trends.",
    ],
    codeUrl: "https://github.com/NirajanBanjade/Learning_kafka",
  },
  {
    name: "Xstack",
    tagline: "Smarter Clipboard History",
    purpose:
      "Built for students, developers, and researchers who frequently copy information and need an organized way to recover and reuse it.",
    stack: ["TypeScript", "React.js", "Chrome Extension APIs"],
    features: [
      "Automatically saves copied text in a searchable clipboard stack so important snippets are not lost.",
      "Prevents duplicate entries while preserving source information for better organization and traceability.",
    ],
    codeUrl: "https://github.com/NirajanBanjade/Xstack",
  },
  {
    name: "Kwizzy",
    tagline: "AI-Powered Personalized Quizzes",
    purpose:
      "Built for students who want personalized assessments, immediate feedback, and a clear view of their learning progress.",
    stack: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Gemini API", "REST APIs"],
    features: [
      "Generates personalized quizzes in real time using LLM integration through the Gemini API.",
      "Tracks user performance and progress to provide dynamic feedback and learning analytics.",
    ],
    codeUrl: "https://github.com/NirajanBanjade/Kwizzy",
  },
  {
    name: "Library Management System",
    tagline: "Full-Stack Library Operations",
    purpose:
      "Built for libraries that need a secure and reliable platform for managing books, users, and check-in or checkout operations.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB Atlas", "AWS EC2", "REST APIs"],
    features: [
      "Real-time book inventory and borrowing workflows with separate permissions for library users and administrators.",
      "AWS-deployed REST architecture supporting secure authentication and reliable CRUD operations across library records.",
    ],
    codeUrl: "https://github.com/NirajanBanjade/Library-Management",
  },
  {
    name: "Nstore",
    tagline: "Responsive E-Commerce Experience",
    purpose:
      "Built for online shoppers who need a simple and responsive way to browse products and interact with an e-commerce catalog.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    features: [
      "Secure user authentication and a database-backed catalog containing more than 20 products.",
      "Responsive shopping interface optimized for mobile, tablet, and desktop devices.",
    ],
    codeUrl: "https://github.com/NirajanBanjade/E-commerce-Website",
  },
];

export const certifications = [
  "Bronze Medal - ICPC Programming Contest Texas-Mexico (2023–2024)",
  "Academic Excellence Award (2024)",
  "Student Government Scholar (2023 & 2026)",
  "President's List (2024)",
  "Dean's List (Every Semester)",
  "Oak Ridge Computing Academy (ORCA) — HPC Systems Administration Training",
  "NVIDIA - Building AI Agents with Multimodal Models",
  "CodePath - AI Engineering",
];

export const nav = [
  { href: "#home", label: "Home" },
  { href: "#education", label: "Education" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export const outsideInterests = [
  {
    name: "Chess",
    icon: "crown",
    blurb:
      "Most days, you’ll find me playing a few rapid or blitz games. I enjoy spotting patterns, building an attack, and occasionally realizing one move too late that I’ve blundered my queen.",
  },
  {
    name: "Markets, Business, Startups and Trading",
    icon: "trending-up",
    blurb: "You can wake me up from my sleep to join the talk about these topics.",
  },
  {
    name: "Table Tennis",
    icon: "circle-dot",
    blurb: "I love Table Tennis. I don't usually play it. But, I play well when i do.",
  },
  {
    name: "Cricket",
    icon: "target",
    blurb:
      "Cricket has been part of my life since childhood. Started watching very early, and has never say 'no' when someone asks to play.",
  },
  {
    name: "Football",
    icon: "goal",
    blurb:
      "I play casual football with friends whenever I get the chance. I also follow the Premier League, UCL, and Laliga, which means some weekends are far more stressful than they need to be.",
  },
];
