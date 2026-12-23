import { Project, EducationItem, SkillCategory, Milestone, LeadershipItem } from '../types';

export const PERSONAL_INFO = {
  name: 'Pathivada Ranjith Kumar',
  handle: '<PRK/>',
  title: 'AI & Data Engineer',
  resume: '/Pathivada-Ranjith-Kumar-Resume.pdf',
  heroBio: 'I build data pipelines and AI tools that find answers in documents, read handwriting and turn interview goals into study plans.',
  profileObjective: 'AI and data engineer building data pipelines and AI applications. Experience with PySpark, SQL, document retrieval and multi-agent workflows.',
  originsBio1: 'I’m a Computer Science undergraduate at RGUKT Nuzvid with a CGPA of approximately 9.35/10. I ranked 1,202nd in GATE 2026 with a score of 697. My machine learning and deep learning projects span handwriting recognition, visual search and document retrieval.',
  originsBio2: 'I use PyTorch for sequence modeling and combine LangChain, LangGraph and vector databases with FastAPI for retrieval and multi-agent applications. My focus is on NLP, multimodal models and optimizing systems for production.',
  email: 'ranjithkumarpathivada@gmail.com',
  phone: '+91 9182641596',
  github: 'https://github.com/620593',
  linkedin: 'https://linkedin.com/in/ranjithkumarpathivada',
  location: 'Vizianagaram, Andhra Pradesh',
  profileImage: '/img.jpeg',
};

export const EXPERIENCE = {
  role: PERSONAL_INFO.title,
  company: 'MHK Tech Inc.',
  period: 'September 15, 2026 – Present',
  highlights: [
    'Built ETL and ELT pipelines in PySpark and SQL to move data from Databricks to Snowflake.',
    'Mapped schemas, converted data types and compared row counts. Added logging and exception handling to diagnose failed loads.',
    'Built a document retrieval prototype during AI training using text embeddings, semantic search and the Groq API.',
  ],
};

export const PROJECTS_DATA: Project[] = [
  {
    id: 'enterprise-rag-chatbot',
    title: 'Enterprise RAG Chatbot',
    subtitle: 'Hybrid search + LangGraph',
    badgeType: 'cyan',
    image: '/projects/answer-documents.webp',
    alt: 'Document Q&A. A magnifying glass highlights the source of an answer.',
    description: 'How can you answer questions across PDFs, Word files and scans while keeping the source of each answer visible?',
    approach: 'I combined keyword and vector search in a LangGraph pipeline that checks retrieved passages before generating an answer.',
    outcome: 'The chatbot returns answers with citations back to the uploaded documents.',
    architecture: [
      'Extract tables and text from PDFs and DOCX files, read TXT and Markdown, and apply Tesseract OCR to images. Prepend context to each chunk before indexing.',
      'Fuse 1,024-dimensional BGE embeddings in Qdrant Cloud with BM25 keyword matches using reciprocal rank fusion.',
      'Rewrite the question, retrieve passages, grade relevance and generate a cited answer with Groq LLaMA 3.3 70B. FastAPI serves the pipeline on Render.',
    ],
    tags: ['LangGraph', 'FastAPI', 'Groq LLaMA 3.3', 'Qdrant Cloud', 'BM25', 'RAG Pipeline', 'OCR', 'Render'],
    githubUrl: 'https://github.com/620593/RAG-Chatbot',
    demoUrl: 'https://rag-chatbot-gray.vercel.app/',
    demoLabel: 'View chat interface',
    note: 'The interface loads separately from the Render API. Chat may be unavailable while the API starts.'
  },
  {
    id: 'ai-interview-prep',
    title: 'AI-Powered Interview Preparation Assistant',
    subtitle: 'Multi-agent LLM system',
    badgeType: 'purple',
    image: '/projects/interview-coach.webp',
    alt: 'AI interview prep. A résumé and job questions lead to a study calendar.',
    description: 'A general study guide rarely fits a specific role, company and interview date.',
    approach: 'I used LangGraph agents to research the company, identify coding patterns and plan study sessions in parallel.',
    outcome: 'Candidates get a day-by-day roadmap and a dashboard for tracking progress.',
    architecture: [
      'Extract the target company, role and available days from a request sent to FastAPI.',
      'Run company research, curriculum design, coding pattern selection and scheduling as separate tasks.',
      'Combine the results in an HTML study guide and show it in the React dashboard. MongoDB stores saved plans.',
    ],
    tags: ['LangGraph', 'FastAPI', 'LLMs', 'Python', 'Multi-Agent', 'HTML Dashboard'],
    githubUrl: 'https://github.com/620593/interview-prep',
    demoUrl: 'https://interview-prep-bice-delta.vercel.app/',
    demoLabel: 'Open PrepAI',
    note: 'Opens the demo sign-in screen.',
  },
  {
    id: 'htr-engine',
    title: 'Handwritten Text Recognition using CRNN',
    subtitle: 'CNN + BiLSTM + CTC',
    badgeType: 'purple',
    image: '/projects/handwriting.webp',
    alt: 'Handwriting to text with OCR. A scanned handwritten note becomes typed text.',
    description: 'Letters in cursive handwriting often touch, making it difficult to isolate individual characters.',
    approach: 'I trained a CRNN on synthetic text and fine-tuned it on IAM handwriting to transcribe whole lines without splitting them into letters.',
    outcome: 'About 92% character correct rate (CCR) on 2,076 IAM test lines using a random 60/20/20 train, validation and test split.',
    architecture: [
      'Extract features with a convolutional network. Model the sequence in both directions with a BiLSTM and train with CTC loss.',
      'Decode by merging consecutive repeats and removing blank tokens. Compute CCR as one minus the character error rate.',
      'The notebook shuffles lines with seed 42. Its test output reports 92.26% CCR and its saved summary reports 91.60%. Both round to 92%.',
    ],
    tags: ['CRNN', 'PyTorch', 'CNN', 'BiLSTM', 'CTC Loss', 'IAM Dataset', 'OpenCV'],
    githubUrl: 'https://github.com/620593/Segmentation-Free-Handwritten-Text-Recognition',
    evidenceUrl: 'https://github.com/620593/Segmentation-Free-Handwritten-Text-Recognition/blob/main/IAM_HTR_Finetune_Pipeline%20(1).ipynb',
  },
  {
    id: 'triguard-ai',
    title: 'TriGuard AI',
    subtitle: 'Multimodal medical triage assistant',
    badgeType: 'pink',
    image: '/projects/triage.webp',
    alt: 'AI medical triage. A recording and X-ray lead to a risk assessment.',
    description: 'A symptom description, a voice recording and an image each need different processing before a triage conversation can begin.',
    approach: 'I built a FastAPI and LangGraph workflow that routes text, voice, reports, X-rays and skin images to the appropriate tools.',
    outcome: 'The prototype combines symptom extraction, risk scoring and emergency escalation in one conversation.',
    architecture: [
      'Transcribe voice with Whisper, extract text with Tesseract OCR and route image inputs to vision analysis.',
      'Use conditional routing for risk assessment and red flags. A separate LLM judge reviews responses before display.',
      'Connect the React interface to REST endpoints with Google OAuth and JWT. MongoDB stores opt-in conversation history.',
    ],
    tags: ['LangGraph', 'FastAPI', 'Groq LLMs', 'Whisper', 'Tesseract OCR', 'React', 'MongoDB', 'JWT'],
    githubUrl: 'https://github.com/620593/TriGuard-AI-Medical-Triage-Assistant',
    demoUrl: 'https://tri-guard-ai-medical-triage-assista.vercel.app/',
    demoLabel: 'Open TriGuard',
    note: 'Project preview only. Avoid entering personal health information.',
  },
  {
    id: 'cbir-studio',
    title: 'Content-Based Image Retrieval (CBIR) Studio',
    subtitle: 'ResNet-50 + FAISS + Streamlit',
    badgeType: 'cyan',
    image: '/projects/visual-search.webp',
    alt: 'Search by image. A mountain photo leads to a collection of similar landscapes.',
    description: 'How can someone find similar scenes when they have a reference image but no useful keywords?',
    approach: 'I used ResNet-50 to encode each image and FAISS to look up neighboring vectors by Euclidean distance.',
    outcome: 'The Streamlit interface returns the five closest matches. The source collection is the Intel Image Classification dataset of about 25,000 images.',
    architecture: [
      'Extract 2,048-dimensional vectors with a pretrained ResNet-50 and store the image paths alongside the FAISS index.',
      'Apply the same model to a query image. Search the IndexFlatL2 index and map the nearest vectors back to image paths.',
      'Display the matching images and distances in Streamlit. The repository includes local setup instructions.',
    ],
    tags: ['ResNet-50', 'FAISS', 'Streamlit', 'Python', 'Vector Search', 'Nearest-Neighbor'],
    githubUrl: 'https://github.com/620593/Content-Based-Image-Retrieval-CBIR-',
  },
  {
    id: 'voicecore-skyway',
    title: 'VoiceCore / Skyway',
    subtitle: 'Owner-only voice recognition',
    badgeType: 'purple',
    image: '/projects/owner-voice.webp',
    alt: 'Owner’s voice only. A microphone accepts the owner’s voice and rejects a different speaker.',
    description: 'Two people can say the same command. VoiceCore is designed to respond only to the owner.',
    approach: 'I compare the speaker’s voice with the owner’s saved voice profile. If they don’t match, the system ignores the command.',
    outcome: 'I tested push-to-talk recording and local speech recognition with synthetic audio. Live testing with the enrolled owner is pending.',
    architecture: [
      'Capture a spoken command with push-to-talk and filter the audio.',
      'Compare the voice with the owner’s read-only profile and reject other speakers.',
      'Recognize the command locally and pass it to the Three.js flight simulator only if the owner’s voice matches.',
    ],
    tags: ['Three.js', 'Speaker Verification', 'Speech Recognition'],
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    period: '2023 – 2027',
    title: 'B.Tech in Computer Science',
    institution: 'Rajiv Gandhi University of Knowledge Technologies, Nuzvid',
    grade: 'CGPA ≈ 9.35 / 10',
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
    skills: ['Python', 'SQL', 'Java', 'C', 'JavaScript']
  },
  {
    category: 'DATA ENGINEERING',
    colorTheme: 'purple',
    skills: ['PySpark', 'Apache Spark', 'Databricks', 'Snowflake', 'Delta Lake', 'ETL', 'ELT', 'Data Migration']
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
    skills: ['MongoDB', 'Qdrant', 'Pinecone', 'FAISS', 'ChromaDB']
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
    icon: 'event_available'
  },
  {
    id: 'web-designer',
    role: 'Web Designer',
    organization: 'CYGNUS 2K25, RGUKT Nuzvid',
    period: 'Mar 2025',
    description: 'Designed the festival’s interactive web interface and created its digital assets.',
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
  'PYSPARK',
  'SNOWFLAKE',
  'SQL'
];

