// ============================================================
// personalData.js — All portfolio content for Sunidhi R Kulkarni
// Update this file to change any content on the site.
// ============================================================

export const PERSONAL_INFO = {
  name: 'Sunidhi R Kulkarni',
  role: 'Frontend Developer',
  location: 'Gangavathi, Karnataka, India',
  email: 'sunidhirk05@gmail.com',
  phone: '+91-8951596813',
  linkedin: 'https://linkedin.com/in/sunidhi-r-kulkarni-84647131a',
  github: 'https://github.com/', // ← Add your GitHub URL here
  resumeUrl: '/assets/Sunidhi_R_Kulkarni_Resume.pdf', // Place resume in public/assets/
  profileSummary:
    'A passionate and self-driven learner with a strong interest in developing innovative solutions for real-world problems. Quick to adapt, eager to learn new technologies, and effective in collaborative environments.',
  heroRoles: ['Frontend Developer', 'React Developer', 'Software Developer'],
};

export const ABOUT = {
  bio: `I am a passionate and self-driven learner currently pursuing my B.E. in Artificial Intelligence & Machine Learning. My journey in technology began with a deep curiosity about how intelligent systems work — which led me to explore Machine Learning, NLP, and eventually Frontend Web Development.

I enjoy building things that combine analytical thinking with creative design. Whether it's training an ML model or crafting a responsive React interface, I bring the same energy and attention to detail to everything I work on. I thrive in collaborative environments and am always eager to pick up new skills.`,
  careerObjective:
    'Seeking opportunities to grow as a Frontend Developer while contributing through analytical thinking and creative problem-solving in a dynamic team environment.',
  education: [
    {
      id: 'edu-1',
      degree: 'B.E. in Artificial Intelligence & Machine Learning',
      institution: 'Ballari Institute of Technology and Management, Karnataka',
      period: '2022 – 2026',
      score: 'CGPA: 7.85',
      description: 'Focused on AI/ML fundamentals, NLP, data analytics, and web development. Final year project on Agentic AI-based phishing email detection.',
    },
    {
      id: 'edu-2',
      degree: 'Pre-University (PCMB)',
      institution: 'Sri Vidyaniketan PU College, Karnataka',
      period: '2020 – 2022',
      score: '68%',
      description: 'Completed Physics, Chemistry, Mathematics and Biology stream.',
    },
    {
      id: 'edu-3',
      degree: 'SSLC (10th Grade)',
      institution: 'Bethel English Medium High School, Karnataka',
      period: '2008 – 2020',
      score: '81.6%',
      description: 'Strong foundation in Mathematics and Science.',
    },
  ],
  strengths: [
    'Quick Learner & Adaptable',
    'Analytical Thinking',
    'Creative Problem Solving',
    'Collaborative Team Player',
    'Attention to Detail',
  ],
  interests: ['Machine Learning', 'NLP', 'Frontend Web Development', 'Data Analytics'],
  languages: ['Kannada', 'English', 'Hindi'],
  hobbies: ['Singing', 'Chess', 'Badminton'],
};

export const SKILLS = [
  // Programming Languages
  { id: 'sk-1', name: 'Python', category: 'Programming Languages', level: 'Advanced', percentage: 85 },
  { id: 'sk-2', name: 'Java', category: 'Programming Languages', level: 'Beginner', percentage: 50 },
  { id: 'sk-3', name: 'SQL', category: 'Programming Languages', level: 'Intermediate', percentage: 70 },
  // Frontend
  { id: 'sk-4', name: 'HTML5', category: 'Frontend', level: 'Advanced', percentage: 90 },
  { id: 'sk-5', name: 'CSS3', category: 'Frontend', level: 'Advanced', percentage: 85 },
  { id: 'sk-6', name: 'JavaScript', category: 'Frontend', level: 'Intermediate', percentage: 75 },
  { id: 'sk-7', name: 'React.js', category: 'Frontend', level: 'Intermediate', percentage: 70 },
  { id: 'sk-8', name: 'Tailwind CSS', category: 'Frontend', level: 'Intermediate', percentage: 75 },
  // AI / ML
  { id: 'sk-9', name: 'Machine Learning', category: 'AI / ML', level: 'Intermediate', percentage: 72 },
  { id: 'sk-10', name: 'NLP', category: 'AI / ML', level: 'Intermediate', percentage: 68 },
  { id: 'sk-11', name: 'Data Preprocessing', category: 'AI / ML', level: 'Intermediate', percentage: 70 },
  { id: 'sk-12', name: 'Data Visualization', category: 'AI / ML', level: 'Intermediate', percentage: 68 },
  // Tools
  { id: 'sk-13', name: 'Git', category: 'Tools', level: 'Intermediate', percentage: 75 },
  { id: 'sk-14', name: 'GitHub', category: 'Tools', level: 'Intermediate', percentage: 75 },
  { id: 'sk-15', name: 'Jupyter Notebook', category: 'Tools', level: 'Advanced', percentage: 80 },
  { id: 'sk-16', name: 'VS Code', category: 'Tools', level: 'Advanced', percentage: 85 },
];

export const PROJECTS = [
  {
    id: 'proj-1',
    title: 'Agentic AI-Based Phishing Email Detection System',
    shortDescription:
      'AI-powered system detecting phishing vs. legitimate emails using NLP and ML classification with 90%+ accuracy.',
    description:
      'Rising phishing attacks are hard to detect manually and pose serious cybersecurity risks. This project addresses that by building an end-to-end ML pipeline with NLP-based feature extraction to classify emails in real time.\n\nThe system preprocesses raw email data, extracts linguistic and structural features, trains a classification model, and delivers predictions through a Streamlit dashboard — all with 90%+ accuracy on test data.',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    techStack: ['Python', 'NLP', 'Machine Learning', 'Streamlit'],
    githubLink: 'https://github.com/',
    liveLink: '#',
    featured: true,
    completionDate: 'Jan 2026',
    period: 'May 2025 – Jan 2026',
    features: [
      'Email data preprocessing & cleaning',
      'NLP-based feature extraction',
      'ML classification model (90%+ accuracy)',
      'Real-time analytics dashboard (Streamlit)',
      'Prediction visualization',
    ],
    challenges:
      'Handling imbalanced datasets (far more legitimate than phishing samples) and minimising false positives required careful under/over-sampling strategies and threshold tuning.',
    learned:
      'End-to-end ML pipeline design, NLP feature engineering, building real-time dashboards with Streamlit.',
    publication: 'Published: "Agentic AI-based Email Classification" — IJSREM Journal, March 2026',
    architecture:
      'Data ingestion → Preprocessing → Feature Engineering (TF-IDF / word embeddings) → Model Training → Streamlit Dashboard for inference.',
    futureImprovements:
      'Integrate with email clients via API for live scanning; explore transformer-based models (BERT) for improved accuracy.',
    categories: ['Python', 'AI/ML'],
  },
  {
    id: 'proj-2',
    title: 'Student ID Card Management System',
    shortDescription:
      'Secure role-based web app for managing student ID records with authentication and full CRUD operations.',
    description:
      'Manual student record management was inefficient and prone to unauthorized access. This web application solves that with role-based authentication, structured CRUD operations, and a SQL-backed database — ensuring data integrity and security.',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
    techStack: ['Python', 'Flask', 'SQL'],
    githubLink: 'https://github.com/',
    liveLink: '#',
    featured: false,
    completionDate: 'Jan 2025',
    period: 'Dec 2024 – Jan 2025',
    features: [
      'Secure login with role-based access control',
      'Full CRUD for student ID records',
      'SQL database integration',
      'Admin and student-facing views',
    ],
    challenges:
      'Implementing robust role-based access control to ensure students could only view their own records while admins retained full access.',
    learned:
      'Flask backend development, SQL database handling, authentication and authorization design patterns.',
    architecture:
      'Flask REST routes → SQL database (SQLite/MySQL) → Jinja2 templated frontend with role-aware rendering.',
    futureImprovements:
      'Migrate frontend to React.js, add barcode/QR-code generation for physical ID cards.',
    categories: ['Python', 'Full Stack'],
  },
  {
    id: 'proj-3',
    title: 'Log File Analyzer',
    shortDescription:
      'Python-based tool to analyze and visualize system log data, detect anomalies, and generate summary reports.',
    description:
      'Manual log review made it hard to spot anomalies and trends quickly. This tool automates log parsing, detects anomalies using statistical thresholds, and generates clear visual reports — built during an internship at EZ Training and Technologies.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    techStack: ['Python', 'Data Analytics', 'Data Visualization'],
    githubLink: 'https://github.com/',
    liveLink: '#',
    featured: false,
    completionDate: 'May 2024',
    period: 'Apr 2024 – May 2024 (Internship — EZ Training and Technologies)',
    features: [
      'Automated log file parsing',
      'Anomaly detection with threshold-based flagging',
      'Visual summary reports (charts & graphs)',
      'Export reports to file',
    ],
    challenges:
      'Handling varied and inconsistent log formats across different system sources required flexible parsing logic.',
    learned:
      'Data analytics workflows, Python visualization libraries (Matplotlib/Seaborn), real-world log data handling.',
    architecture:
      'Log Parser → Anomaly Detection Engine → Visualization Layer → Report Generator.',
    futureImprovements:
      'Add a web interface with real-time log streaming and ML-based anomaly classification.',
    categories: ['Python', 'AI/ML'],
  },
];

export const CERTIFICATIONS = [
  {
    id: 'cert-1',
    title: 'Artificial Intelligence',
    organization: 'Infosys Springboard',
    date: '2024',
    image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'cert-2',
    title: 'Python Programming',
    organization: 'EZTS Technologies',
    date: '2024',
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'cert-3',
    title: 'AWS Cloud Practitioner',
    organization: 'Amazon Web Services (AWS)',
    date: '2024',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
  },
];

export const ACHIEVEMENTS = [
  { id: 'ach-1', label: 'Projects Completed', value: 3, suffix: '+', icon: 'briefcase' },
  { id: 'ach-2', label: 'Technologies Learned', value: 10, suffix: '+', icon: 'cpu' },
  { id: 'ach-3', label: 'Certificates Earned', value: 3, suffix: '', icon: 'award' },
  { id: 'ach-4', label: 'Coding Problems Solved', value: 50, suffix: '+', icon: 'code' },
  { id: 'ach-5', label: 'Hackathon Placement', value: 9, suffix: 'th', icon: 'zap' },
];

export const HIGHLIGHTS = [
  {
    icon: 'book',
    title: 'Research Publication',
    description: '"Agentic AI-based Email Classification" — IJSREM Journal, March 2026',
  },
  {
    icon: 'zap',
    title: 'Hackathon Achievement',
    description: 'Secured 9th place in a competitive hackathon',
  },
  {
    icon: 'music',
    title: 'Beyond Code',
    description: 'Singer, chess enthusiast, and badminton player',
  },
];
