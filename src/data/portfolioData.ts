export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: 'AI / ML' | 'Full-Stack' | 'Computer Vision' | Array<'AI / ML' | 'Full-Stack' | 'Computer Vision'>;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  stars?: number;
  featured: boolean;
  highlights: string[];
  badgeText?: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: { name: string; level: number; highlight?: boolean }[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  badge: string;
  description: string;
  skillsCovered: string[];
  verified: boolean;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: 'Aabhash Rahut',
    role: 'AI Engineer & Full-Stack Developer',
    location: 'India',
    institution: 'Vellore Institute of Technology (VIT Bhopal)',
    degree: 'B.Tech in Computer Science & Engineering',
    email: 'aabhashrahut00@gmail.com',
    github: 'https://github.com/Aabhash-19',
    linkedin: 'https://www.linkedin.com/in/aabhash-rahut-395589202/',
    avatar: 'https://avatars.githubusercontent.com/u/211277611?v=4',
    bio: 'Avid learner, analytical thinker, and software developer. Specialized in building end-to-end AI applications, vector search architectures, computer vision tools, and high-performance full-stack web platforms.',
    stats: [
      { label: 'Public Repositories', value: '20+' },
      { label: 'Production AI Apps', value: '6+' },
      { label: 'Core Specialization', value: 'LLMs & Edge AI' },
      { label: 'Institution', value: 'VIT Bhopal' }
    ]
  },

  certifications: [
    {
      id: 'umich-ml',
      title: 'Applied Machine Learning',
      issuer: 'University of Michigan',
      badge: 'ML & Data Science',
      description: 'Advanced specialization covering supervised & unsupervised learning, model evaluation metrics, feature engineering, and scikit-learn algorithmic pipelines.',
      skillsCovered: ['Supervised Learning', 'Model Evaluation', 'Scikit-Learn', 'Feature Engineering'],
      verified: true
    },
    {
      id: 'nptel-cloud-iot',
      title: 'Cloud Computing & Internet of Things (IoT)',
      issuer: 'NPTEL (IIT / Govt. of India)',
      badge: 'Cloud & Infrastructure',
      description: 'Comprehensive certification in distributed cloud architectures, virtual machines, IoT protocol stacks, edge node analytics, and cloud service models.',
      skillsCovered: ['Cloud Architecture', 'IoT Edge Nodes', 'Virtualization', 'Distributed Systems'],
      verified: true
    },
    {
      id: 'google-it-support',
      title: 'Google IT Support Professional',
      issuer: 'Google',
      badge: 'IT Systems & Networks',
      description: 'Professional credential validating core computer networking, operating systems management, system administration, network security, and infrastructure troubleshooting.',
      skillsCovered: ['Networking Protocols', 'System Administration', 'Network Security', 'Linux/OS Management'],
      verified: true
    },
    {
      id: 'azure-data-fundamentals',
      title: 'Microsoft Azure Data Fundamentals (DP-900)',
      issuer: 'Microsoft',
      badge: 'Cloud Data & Analytics',
      description: 'Foundational certification covering cloud data concepts, relational & non-relational database services in Azure, big data analytics, and cloud storage solutions.',
      skillsCovered: ['Azure SQL', 'Cosmos DB', 'Relational/NoSQL Data', 'Cloud Data Analytics'],
      verified: true
    }
  ] as Certification[],

  projects: [
    {
      id: 'veridra',
      title: 'Veridra',
      tagline: 'Multi-Agent AI Editorial Platform',
      description: 'A full-stack multi-agent AI editorial platform that transforms topics into source-grounded, fact-checked social media content for LinkedIn, X, and Instagram using LangGraph and Tavily Search.',
      category: ['AI / ML', 'Full-Stack'],
      technologies: ['React', 'TypeScript', 'FastAPI', 'Python', 'LangGraph', 'PostgreSQL', 'Tavily'],
      githubUrl: 'https://github.com/Aabhash-19/Veridra',
      liveUrl: 'https://veridra-web.onrender.com',
      featured: true,
      badgeText: 'Multi-Agent AI',
      highlights: [
        'Four specialized AI agents orchestrated with LangGraph & Tavily Search for live research and claim verification',
        'Real-time workflow streaming via Server-Sent Events (SSE) and multi-provider LLM failover (OpenAI, Groq, Gemini)',
        'Seven-dimension editorial rubric, claim-level source traceability, versioned content management, and one-click publishing'
      ]
    },
    {
      id: 'namiverse',
      title: 'NamiVerse',
      tagline: 'AI-Powered Grand Line Anime Navigator',
      description: 'An interactive AI-powered anime navigator featuring Log Pose AI companion, PgVector similarity search for semantic anime retrieval, and weekly broadcast weather reports.',
      category: ['AI / ML', 'Full-Stack'],
      technologies: ['TypeScript', 'Next.js', 'OpenAI / Gemini', 'PgVector', 'PostgreSQL', 'Vercel'],
      githubUrl: 'https://github.com/Aabhash-19/NamiVerse',
      liveUrl: 'https://nami-verse.vercel.app',
      featured: true,
      badgeText: 'Flagship AI App',
      highlights: [
        'Vector Similarity Search using pgvector for instant semantic recommendations',
        'Custom conversational AI personality system (Log Pose AI)',
        'Full responsive UI built with Next.js & TypeScript deployed on Vercel'
      ]
    },
    {
      id: 'smilepet',
      title: 'SmilePet',
      tagline: 'Gamified Virtual Pet Powered by Real Smiles',
      description: 'A webcam-based wellness web application where users practice positive habits by smiling into their webcam. Uses real-time facial landmark detection to earn coins and nurture a digital pet.',
      category: ['Computer Vision', 'Full-Stack'],
      technologies: ['TypeScript', 'Next.js', 'MediaPipe Face Mesh', 'Prisma', 'Supabase'],
      githubUrl: 'https://github.com/Aabhash-19/SmilePet',
      liveUrl: 'https://smile-pet.vercel.app',
      featured: true,
      badgeText: 'Vision + Game',
      highlights: [
        'Real-time webcam facial mesh tracking via Google MediaPipe',
        'Gamified progress system with Supabase backend and Prisma ORM',
        'Interactive pixel-art virtual pet reaction engine'
      ]
    },
    {
      id: 'paperpilot',
      title: 'PaperPilot-AI',
      tagline: 'Industrial AI Quality Deviation Copilot',
      description: 'Industrial AI copilot that predicts paper quality deviations during grade changes in manufacturing, explains root causes, and recommends safe setpoint adjustments to minimize waste.',
      category: ['AI / ML', 'Full-Stack'],
      technologies: ['Python', 'Streamlit', 'Scikit-Learn', 'PyTorch', 'Vercel'],
      githubUrl: 'https://github.com/Aabhash-19/PaperPilot-AI',
      liveUrl: 'https://paper-pilot-ai-blush.vercel.app',
      featured: true,
      badgeText: 'Industrial AI',
      highlights: [
        'Predictive machine learning pipeline for manufacturing quality deviations',
        'Explainable AI root cause diagnostic engine for operators',
        'Real-time setpoint recommendation dashboard'
      ]
    },
    {
      id: 'booklens',
      title: 'BookLens',
      tagline: 'AI Cover Scanning & Book Discovery App',
      description: 'AI-driven book discovery web application allowing users to upload or scan book cover images to instantly retrieve detailed metadata, AI reading recommendations, and personal tracking.',
      category: ['AI / ML', 'Full-Stack'],
      technologies: ['Python', 'Google Gemini Vision', 'Flask / FastAPI', 'Tailwind', 'Vercel'],
      githubUrl: 'https://github.com/Aabhash-19/BookLens',
      liveUrl: 'https://book-lens-tawny.vercel.app',
      featured: true,
      badgeText: 'Vision AI',
      highlights: [
        'Cover image recognition using Gemini multimodal vision models',
        'Automated book cataloging & personalized reading recommendations',
        'Seamless desktop & mobile web experience'
      ]
    },
    {
      id: 'plantix',
      title: 'Plantix AI',
      tagline: 'Deep Learning Crop Disease Diagnostic Engine',
      description: 'Plant disease detection application leveraging Gemini Vision API and custom CNN models to identify crop leaf diseases, prescribe treatments, and assist agricultural health monitoring.',
      category: 'Computer Vision',
      technologies: ['Python', 'PyTorch / TensorFlow', 'Google Gemini API', 'Streamlit'],
      githubUrl: 'https://github.com/Aabhash-19/Plantix',
      liveUrl: 'https://plantix.streamlit.app',
      featured: false,
      badgeText: 'AgriTech AI',
      highlights: [
        'CNN image classification pipeline trained on leaf diagnostic datasets',
        'Automated treatment recommendation engine powered by LLMs',
        'Deployed on Streamlit Cloud for instant farmer accessibility'
      ]
    },
    {
      id: 'divyadrishti',
      title: 'DivyaDrishti',
      tagline: 'AI Assistive Vision & Currency Detection for Visually Impaired',
      description: 'An AI-powered assistive vision system designed to aid visually impaired individuals by detecting objects and Indian Rupee (INR) currency notes in real time with client-server audio feedback.',
      category: 'Computer Vision',
      technologies: ['Python', 'YOLOv8', 'Flask', 'OpenCV', 'pyttsx3 Audio', 'Client-Server'],
      githubUrl: 'https://github.com/Aabhash-19/DivyaDrishti',
      featured: true,
      badgeText: 'Assistive Vision AI',
      highlights: [
        'Real-time object detection and INR currency recognition powered by YOLOv8',
        'Smart model toggler for dynamic inference switching based on user query',
        'Real-time text-to-speech audio guidance engine using pyttsx3'
      ]
    },
    {
      id: 'fake-news-classification',
      title: 'Fake News Classification',
      tagline: 'NLP & Machine Learning Misinformation Detection Pipeline',
      description: 'Natural Language Processing and Machine Learning classification system designed to detect and classify misleading news articles using TF-IDF feature extraction and supervised ML algorithms.',
      category: 'AI / ML',
      technologies: ['Python', 'Scikit-Learn', 'NLTK', 'TF-IDF Vectorizer', 'Pandas', 'Streamlit'],
      githubUrl: 'https://github.com/Aabhash-19/Fake-News-Classification',
      featured: false,
      badgeText: 'NLP & Machine Learning',
      highlights: [
        'Text preprocessing pipeline with stop-word removal, stemming, and TF-IDF feature extraction',
        'Supervised ML classifiers (PassiveAggressive Classifier, Naive Bayes, Logistic Regression)',
        'Interactive web interface for instant article authenticity verification'
      ]
    }
  ] as Project[],

  skillCategories: [
    {
      title: 'Languages & Core',
      icon: 'Code2',
      skills: [
        { name: 'Python', level: 95, highlight: true },
        { name: 'TypeScript', level: 88, highlight: true },
        { name: 'JavaScript', level: 92, highlight: true },
        { name: 'SQL / PostgreSQL', level: 85 },
        { name: 'HTML5 / CSS3', level: 90 }
      ]
    },
    {
      title: 'AI, ML & Vision',
      icon: 'Brain',
      skills: [
        { name: 'YOLOv8 / Computer Vision', level: 92, highlight: true },
        { name: 'PyTorch', level: 90, highlight: true },
        { name: 'Google Gemini Vision API', level: 92, highlight: true },
        { name: 'OpenAI API / RAG', level: 88, highlight: true },
        { name: 'NLP & Scikit-Learn', level: 88, highlight: true },
        { name: 'PgVector Search', level: 84 }
      ]
    },
    {
      title: 'Full-Stack & Cloud',
      icon: 'Layers',
      skills: [
        { name: 'React.js', level: 92, highlight: true },
        { name: 'Next.js', level: 88, highlight: true },
        { name: 'Node.js / Express', level: 85 },
        { name: 'Supabase / Firebase', level: 86 },
        { name: 'Prisma ORM', level: 82 },
        { name: 'Vercel / Streamlit', level: 92 }
      ]
    },
    {
      title: 'Tools & Workflows',
      icon: 'Wrench',
      skills: [
        { name: 'Git & GitHub', level: 92, highlight: true },
        { name: 'Apple Silicon MPS', level: 88 },
        { name: 'Postman / REST APIs', level: 90 },
        { name: 'Vite / Webpack', level: 85 }
      ]
    }
  ] as SkillCategory[],

  education: {
    institution: 'Vellore Institute of Technology (VIT Bhopal)',
    degree: 'Bachelor of Technology (B.Tech) - Computer Science & Engineering',
    status: 'Undergraduate Student',
    highlights: [
      'Specializing in Artificial Intelligence & Machine Learning coursework',
      'Active developer with 20+ public repositories on GitHub',
      'Focusing on high-performance web systems, vector search, and edge vision'
    ]
  }
};
