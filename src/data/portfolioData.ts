import { Project, EducationItem, SkillCategory, Milestone, LeadershipItem } from '../types';

export const PERSONAL_INFO = {
  name: 'PATHIVADA RANJITH KUMAR',
  handle: '<PRK/>',
  title: 'AI Engineer',
  typingPhrases: [
    'AI ENGINEER |',
    'GENAI & RAG SPECIALIST |',
    'MULTI-AGENT ORCHESTRATOR |',
    'DEEP LEARNING DEVELOPER |',
    'FASTAPI & LLM OPS ENGINEER |'
  ],
  heroTagline: 'I Build Systems.',
  heroBio: 'AI Engineer-focused Computer Science undergraduate (CGPA: 9.3/10) with hands-on experience in Machine Learning, Deep Learning, and LLM-based systems. Skilled in RAG pipelines, multi-agent systems, and scalable backend services.',
  profileObjective: 'AI Engineer-focused Computer Science undergraduate (CGPA: 9.3/10) with hands-on experience in Machine Learning, Deep Learning, and LLM-based systems. Skilled in designing and deploying end-to-end AI solutions, including RAG pipelines, multi-agent systems, and scalable backend services using Python, PyTorch, FastAPI, LangChain, and vector databases. Strong foundation in NLP, sequence modeling, and model optimization, with a focus on building production-ready AI applications.',
  originsBio1: 'Pathivada Ranjith Kumar here — an AI Engineer-focused Computer Science undergraduate (CGPA: 9.3/10) with hands-on experience in Machine Learning, Deep Learning, and LLM-based systems. I specialize in designing and deploying end-to-end AI solutions, including RAG pipelines, multi-agent systems, and scalable backend services using Python, PyTorch, FastAPI, LangChain, and vector databases.',
  originsBio2: 'With a strong foundation in NLP, sequence modeling, and model optimization, I focus on building production-ready AI applications. Holding a strong academic background from RGUKT Nuzvid (CGPA 9.3/10) and an AIR 1202 in GATE 2026 (Score: 697), my expertise spans PyTorch, LangGraph, FastAPI, Vector DBs, and multi-modal models.',
  status: 'Status: Engineering AI Systems',
  email: 'ranjithkumarpathivada@gmail.com',
  phone: '+91 9182641596',
  github: 'https://github.com/620593',
  linkedin: 'https://linkedin.com/in/ranjithkumarpathivada',
  location: 'Vizianagaram, Andhra Pradesh',
  profileImage: '/img.jpeg',
};

export const PROJECTS_DATA: Project[] = [
  {
    id: 'enterprise-rag-chatbot',
    title: 'Enterprise RAG Chatbot',
    subtitle: 'HYBRID SEARCH + LANGGRAPH RAG',
    version: 'v2.0.0',
    badgeType: 'cyan',
    icon: 'psychology',
    image: '/projects/rag-chatbot.jpg',
    description: 'A production-grade, multi-modal Retrieval-Augmented Generation (RAG) chatbot platform that ingests PDFs, DOCX files, and images, indexes them using dense + sparse hybrid search, and answers questions with precise source citations powered by Groq LLaMA 3.3 70B.',
    fullDetails: 'Features multi-format document ingestion (PDF with table extraction, DOCX with headings & tables, Tesseract OCR for images, and plain TXT/MD), Anthropic-style contextual chunk enrichment (1-3 LLM-generated context sentences prepended per chunk), Qdrant Cloud dense vector search (1024-dim BGE-large) fused with BM25 sparse keyword search via Reciprocal Rank Fusion (RRF), and a stateful 4-node LangGraph pipeline (Query Rewrite → Hybrid Retrieve → Relevance Grade → LLM Generate). Includes live swagger docs and persistent Qdrant cloud storage.',
    bullets: [
      'Multi-format document ingestion for PDF (with table extraction), DOCX (headings & tables), PNG/JPG/WEBP (Tesseract OCR), and TXT/MD files with Anthropic-style contextual chunk enrichment.',
      'Hybrid Retrieval (Dense + Sparse) fusing Qdrant Cloud 1024-dim vector search with BM25 keyword search using Reciprocal Rank Fusion (RRF).',
      'State-driven 4-node LangGraph RAG pipeline (Query Rewrite ➔ Hybrid Retrieve ➔ Grade Relevance ➔ LLM Generate) powered by Groq LLaMA 3.3 70B inference with full source citations.'
    ],
    tags: ['LangGraph', 'FastAPI', 'Groq LLaMA 3.3', 'Qdrant Cloud', 'BM25', 'RAG Pipeline', 'OCR', 'Render'],
    githubUrl: 'https://github.com/620593/RAG-Chatbot',
    demoUrl: 'https://rag-chatbot-api.onrender.com',
    metrics: 'Groq LLaMA 3.3 70B ultra-fast inference & Qdrant+BM25 RRF hybrid recall'
  },
  {
    id: 'ai-interview-prep',
    title: 'AI-Powered Interview Preparation Assistant',
    subtitle: 'MULTI-AGENT LLM SYSTEM',
    version: 'v1.2.0',
    badgeType: 'purple',
    icon: 'smart_toy',
    image: '/projects/interview-prep.jpg',
    description: 'Designed and developed a LangGraph-based multi-agent LLM system that generates personalized interview preparation roadmaps based on target company, role, and preparation timeline.',
    fullDetails: 'Built specialized AI agents for information extraction, company research, curriculum planning, coding pattern identification, study scheduling, and HTML dashboard generation. Developed a FastAPI backend with an interactive dashboard to present structured day-by-day interview plans and track progress.',
    bullets: [
      'Designed and developed a LangGraph-based multi-agent LLM system that generates personalized interview preparation roadmaps based on the target company, role, and preparation timeline.',
      'Built specialized AI agents for information extraction, company research, curriculum planning, coding pattern identification, study scheduling, and HTML dashboard generation.',
      'Developed a FastAPI backend with an interactive dashboard to present structured day-by-day interview plans and track preparation progress.'
    ],
    tags: ['LangGraph', 'FastAPI', 'LLMs', 'Python', 'Multi-Agent', 'HTML Dashboard'],
    githubUrl: 'https://github.com/620593/interview-prep',
    demoUrl: 'https://github.com/620593/interview-prep',
    metrics: 'Personalized day-by-day roadmap generation & specialized AI agents'
  },
  {
    id: 'htr-engine',
    title: 'Handwritten Text Recognition using CRNN',
    subtitle: 'CNN + BiLSTM + CTC',
    version: 'v0.9.4',
    badgeType: 'purple',
    icon: 'text_fields',
    image: '/projects/htr-engine.jpg',
    description: 'Designed and implemented a CRNN-based handwritten text recognition model combining CNN feature extraction, BiLSTM sequence modeling, and CTC loss.',
    fullDetails: 'Improved recognition accuracy through transfer learning on synthetic datasets followed by fine-tuning on the IAM dataset, achieving 92% CCR. Developed a complete OCR pipeline for line-level handwritten text recognition without requiring character segmentation.',
    bullets: [
      'Designed and implemented a CRNN-based handwritten text recognition model combining CNN feature extraction, BiLSTM sequence modeling, and CTC loss.',
      'Improved recognition accuracy through transfer learning on synthetic datasets followed by fine-tuning on the IAM dataset, achieving 92% CCR.',
      'Developed a complete OCR pipeline for line-level handwritten text recognition without requiring character segmentation.'
    ],
    tags: ['CRNN', 'PyTorch', 'CNN', 'BiLSTM', 'CTC Loss', 'IAM Dataset', 'OpenCV'],
    githubUrl: 'https://github.com/620593/',
    demoUrl: 'https://github.com/620593/',
    metrics: '92% Character Recognition Rate (CCR) on IAM dataset'
  },
  {
    id: 'triguard-ai',
    title: 'TriGuard AI',
    subtitle: 'MULTIMODAL MEDICAL TRIAGE ASSISTANT',
    version: 'BETA',
    badgeType: 'pink',
    icon: 'medical_services',
    image: '/projects/triguard-ai.jpg',
    description: 'Developed a production-style multimodal medical triage platform integrating text, voice, OCR, X-ray, and skin image analysis using FastAPI, LangGraph, Groq LLMs, Whisper, Tesseract OCR, and React.',
    fullDetails: 'Architected a stateful agentic AI pipeline with conditional routing, symptom extraction, risk scoring, emergency escalation, and LLM-based judge validation. Implemented Google OAuth + JWT, MongoDB conversational memory, and REST APIs, reducing response latency by 30%.',
    bullets: [
      'Developed a production-style multimodal medical triage platform integrating text, voice, OCR, X-ray, and skin image analysis using FastAPI, LangGraph, Groq LLMs, Whisper, Tesseract OCR, and React.',
      'Architected a stateful agentic AI pipeline with conditional routing, symptom extraction, risk scoring, emergency escalation, and LLM-based judge validation for reliable medical assistance.',
      'Implemented secure authentication (Google OAuth + JWT), MongoDB-backed conversational memory, and modular REST APIs, reducing average response latency by 30% through workflow optimization.'
    ],
    tags: ['LangGraph', 'FastAPI', 'Groq LLMs', 'Whisper', 'Tesseract OCR', 'React', 'MongoDB', 'JWT'],
    githubUrl: 'https://github.com/620593/TriGuard-AI-Medical-Triage-Assistant',
    demoUrl: 'https://github.com/620593/TriGuard-AI-Medical-Triage-Assistant',
    metrics: '30% reduction in average response latency through workflow optimization'
  },
  {
    id: 'cbir-studio',
    title: 'Content-Based Image Retrieval (CBIR) Studio',
    subtitle: 'RESNET-50, FAISS, STREAMLIT',
    version: 'v2.1.0',
    badgeType: 'cyan',
    icon: 'image_search',
    image: '/projects/cbir-studio.jpg',
    description: 'Engineered a Content-Based Image Retrieval (CBIR) system using pretrained ResNet-50 feature embeddings for semantic image similarity search.',
    fullDetails: 'Implemented FAISS IndexFlatL2 vector indexing to retrieve visually similar images from a dataset of approximately 25K images with low-latency nearest-neighbor search. Built an end-to-end pipeline integrating feature extraction, vector indexing, metadata mapping, and Streamlit UI.',
    bullets: [
      'Engineered a Content-Based Image Retrieval (CBIR) system using pretrained ResNet-50 feature embeddings for semantic image similarity search.',
      'Implemented FAISS IndexFlatL2 vector indexing to retrieve visually similar images from a dataset of approximately 25K images with low-latency nearest-neighbor search.',
      'Built an end-to-end retrieval pipeline integrating feature extraction, vector indexing, metadata mapping, and an interactive Streamlit interface for real-time image search.'
    ],
    tags: ['ResNet-50', 'FAISS', 'Streamlit', 'Python', 'Vector Search', 'Nearest-Neighbor'],
    githubUrl: 'https://github.com/620593/Content-Based-Image-Retrieval-CBIR-',
    demoUrl: 'https://github.com/620593/Content-Based-Image-Retrieval-CBIR-',
    metrics: 'Low-latency search across approx. 25K image embedding dataset'
  }
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    period: '2023 – 2027',
    title: 'B.Tech in Computer Science',
    institution: 'Rajiv Gandhi University of Knowledge Technologies, Nuzvid',
    grade: 'CGPA: 9.3 / 10',
    status: 'active',
    icon: 'school',
    description: 'Specializing in Artificial Intelligence, Machine Learning, Deep Learning, LLM-based Systems, DSA, OOP, OS, CN, and DBMS.'
  },
  {
    period: '2021 – 2023',
    title: 'Pre-University Course (PUC) – MPC',
    institution: 'Rajiv Gandhi University of Knowledge Technologies, Nuzvid',
    grade: 'CGPA: 10 / 10',
    status: 'completed',
    icon: 'history_edu',
    description: 'Mathematics, Physics, and Chemistry core coursework with perfect academic performance.'
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'PROGRAMMING',
    colorTheme: 'cyan',
    skills: ['Python', 'Java', 'C', 'JavaScript']
  },
  {
    category: 'GENAI & AGENTIC AI',
    colorTheme: 'cyan',
    skills: ['LLMs', 'RAG', 'Prompt Eng.', 'Agentic AI', 'AI Agents', 'Multi-Agent Systems', 'Vector Search']
  },
  {
    category: 'AI / MACHINE LEARNING',
    colorTheme: 'pink',
    skills: ['NLP', 'Deep Learning', 'Transformers', 'Embeddings', 'Semantic Search']
  },
  {
    category: 'FRAMEWORKS & LIBRARIES',
    colorTheme: 'purple',
    skills: ['FastAPI', 'LangChain', 'LangGraph', 'Hugging Face', 'CrewAI', 'Streamlit']
  },
  {
    category: 'DATABASES',
    colorTheme: 'cyan',
    skills: ['MongoDB', 'Pinecone', 'FAISS', 'ChromaDB']
  },
  {
    category: 'TOOLS & INFRASTRUCTURE',
    colorTheme: 'purple',
    skills: ['Git', 'GitHub', 'Docker', 'Linux', 'Postman', 'REST APIs']
  },
  {
    category: 'CORE COMPUTER SCIENCE',
    colorTheme: 'pink',
    skills: ['DSA', 'OOP', 'OS', 'CN', 'DBMS']
  }
];

export const LEADERSHIP_DATA: LeadershipItem[] = [
  {
    id: 'event-coordinator',
    role: 'Event Coordinator',
    organization: 'Teckzite 2K25, RGUKT Nuzvid',
    period: 'Dec 2025',
    description: 'Built an event management dashboard and coordinated 8+ technical events.',
    bullets: [
      'Built an event management dashboard and coordinated 8+ technical events.'
    ],
    icon: 'event_available'
  },
  {
    id: 'web-designer',
    role: 'Web Designer',
    organization: 'CYGNUS 2K25, RGUKT Nuzvid',
    period: 'Mar 2025',
    description: 'Designed interactive web experience and digital layouts for college technical fest.',
    bullets: [
      'Designed web interface and digital assets for CYGNUS 2K25.'
    ],
    icon: 'palette'
  }
];

export const MILESTONES_DATA: Milestone[] = [
  {
    id: 'nptel-ai',
    title: 'NPTEL Artificial Intelligence',
    badge: 'TOP 5% NATIONALLY',
    subtitle: 'Scored in Top 5% nationally among all participants.',
    icon: 'emoji_events',
    colorTheme: 'cyan'
  },
  {
    id: 'cloud-computing',
    title: 'NPTEL Cloud Computing',
    badge: 'TOP 2% NATIONALLY',
    subtitle: 'Ranked in Top 2% nationally among all participants.',
    icon: 'cloud_done',
    colorTheme: 'purple'
  },
  {
    id: 'deep-learning',
    title: 'NPTEL Deep Learning',
    badge: 'ELITE + SILVER',
    subtitle: 'Elite + Silver Certificate in Deep Learning.',
    icon: 'psychology_alt',
    colorTheme: 'pink'
  },
  {
    id: 'gate-2026',
    title: 'GATE (2026)',
    badge: 'AIR 1202',
    subtitle: 'Score: 697 (AIR 1202 in Graduate Aptitude Test in Engineering).',
    icon: 'grade',
    colorTheme: 'cyan'
  }
];

export const MARQUEE_ITEMS = [
  'PYTHON',
  'LANGGRAPH',
  'FASTAPI',
  'RAG_PIPELINES',
  'VECTOR_SEARCH',
  'PYTORCH',
  'MULTI_AGENT',
  'AI_ENGINEER'
];

