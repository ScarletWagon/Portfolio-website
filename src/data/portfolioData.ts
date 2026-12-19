export type ProjectCategory =
  | 'All'
  | 'Agentic AI & ML'
  | 'Robotics & Systems'
  | 'Full-Stack';

export type BlockTheme =
  | 'cobalt'
  | 'coral'
  | 'lime'
  | 'lavender'
  | 'amber'
  | 'ink';

export interface ProjectAward {
  label: string;
  event: string;
  logo: string;
  coverLogo?: boolean;
  wideLogo?: boolean;
  isWinner?: boolean;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  year: string;
  category: Exclude<ProjectCategory, 'All'>;
  blockTheme: BlockTheme;
  isFlagship: boolean;
  summary: string;
  tags: string[];
  award?: ProjectAward;
  heroImage: string;
  heroFit: 'cover' | 'contain';
  heroBg: string;
  screenshots: string[];
  caseStudy: {
    context: string;
    architecture: string;
    keyResult: string;
  };
  stackGroups: Record<string, string[]>;
  links: {
    demoUrl?: string;
    demoLabel?: string;
    sourceUrl?: string;
    sourceLabel?: string;
    internalNote?: string;
  };
}

export interface ExperienceItem {
  id: string;
  period: string;
  organization: string;
  role: string;
  location: string;
  scope: string;
  tags: string[];
}

export interface StackGroup {
  label: string;
  items: string[];
}

export const PROFILE = {
  name: 'Gurpreet Singh',
  metadataBar: [
    'GURPREET SINGH',
    'AGENTIC AI & MACHINE LEARNING',
    'NORTHERN VIRGINIA',
  ],
  headlineRole: 'Agentic AI Engineer & CS Senior at George Mason University.',
  statusChips: [
    'Presidio · AI Intern',
    "HopHacks '26 · SpaceXAI Winner",
    'OceanicAI · GNN Track Winner',
  ],
  bioSentences: [
    "I'm a Computer Science senior at George Mason University (B.S. expected May 2027) focused on agentic systems, applied machine learning, and reliable software architecture.",
    'Teaching computer science shaped how I engineer AI tools, because explaining complex systems step by step exposes weak assumptions fast.',
    'Outside coursework, I build and evaluate multimodal pipelines, robotics navigation stacks, and full-stack applications.',
  ],
  education: {
    school: 'George Mason University',
    degree: 'B.S. in Computer Science',
    period: 'Aug 2023 – May 2027',
    location: 'Fairfax, VA',
  },
  certifications: [
    {
      name: 'GitHub Foundations',
    },
    {
      name: 'Google Cloud Associate Cloud Engineer (ACE)',
      status: 'In Progress',
    },
  ],
  links: {
    email: 'gurpreetkukreja13@gmail.com',
    github: 'https://github.com/ScarletWagon',
    githubHandle: '@ScarletWagon',
    linkedin: 'https://www.linkedin.com/in/gurpreet-singh-6ba967292/',
    resumePdf: './Gurpreet-Singh-Resume.pdf',
  },
  portrait: './image.jpg',
};

export const BLOCK_THEME_STYLES: Record<
  BlockTheme,
  {
    bg: string;
    fg: string;
    pillBg: string;
    pillText: string;
    stroke: string;
    accentFill: string;
  }
> = {
  cobalt: {
    bg: '#2563EB',
    fg: '#FAF8F2',
    pillBg: '#FAF8F2',
    pillText: '#0F172A',
    stroke: '#FAF8F2',
    accentFill: 'rgba(250, 248, 242, 0.16)',
  },
  coral: {
    bg: '#FF4D2D',
    fg: '#FFFFFF',
    pillBg: '#0F172A',
    pillText: '#FFFFFF',
    stroke: '#FFFFFF',
    accentFill: 'rgba(15, 23, 42, 0.14)',
  },
  lime: {
    bg: '#BEF264',
    fg: '#0F172A',
    pillBg: '#0F172A',
    pillText: '#FFFFFF',
    stroke: '#0F172A',
    accentFill: 'rgba(15, 23, 42, 0.09)',
  },
  lavender: {
    bg: '#E0E7FF',
    fg: '#0F172A',
    pillBg: '#0F172A',
    pillText: '#FFFFFF',
    stroke: '#0F172A',
    accentFill: 'rgba(37, 99, 235, 0.12)',
  },
  amber: {
    bg: '#FDE68A',
    fg: '#0F172A',
    pillBg: '#0F172A',
    pillText: '#FFFFFF',
    stroke: '#0F172A',
    accentFill: 'rgba(15, 23, 42, 0.09)',
  },
  ink: {
    bg: '#0F172A',
    fg: '#FAF8F2',
    pillBg: '#FAF8F2',
    pillText: '#0F172A',
    stroke: '#FAF8F2',
    accentFill: 'rgba(250, 248, 242, 0.12)',
  },
};

export const EXPERIENCE_LEDGER: ExperienceItem[] = [
  {
    id: 'presidio',
    period: 'Jun 2026 – Present',
    organization: 'Presidio (Office of the CTO)',
    role: 'Agentic AI Engineer · Digital Field CTO Intern',
    location: 'Herndon, VA · Hybrid',
    scope:
      'Architected enterprise AI control planes, Kong AI Gateways, and identity-scoped governance using Microsoft Entra ID, Agent 365, AWS Bedrock, and AgentCore across healthcare, automotive, and sports media.',
    tags: ['AWS Bedrock', 'AgentCore', 'Kong AI Gateway', 'Agent 365', 'Entra ID', 'MCP'],
  },
  {
    id: 'gmu',
    period: 'Aug 2024 – Present',
    organization: 'George Mason University',
    role: 'Ambassador (College of Engineering & Computing) & Research / Learning Assistant',
    location: 'Fairfax, VA',
    scope:
      'Serving as an Ambassador for the College of Engineering and Computing while previously collaborating on black-hole research, ML curriculum tools, and remote observatory systems.',
    tags: ['Python', 'Linux', 'SQL', 'Data Visualization', 'Astrophysics Telemetry'],
  },
  {
    id: 'icode',
    period: 'Aug 2024 – Present',
    organization: 'iCode School Franchise',
    role: 'Software Engineering Technical Lead',
    location: 'Burke, VA',
    scope:
      'Authored franchise-wide AI/NLP and full-stack curricula (Python, Java, C++, JavaScript), taught VEX IQ and VEX V5 robotics, deployed classroom apps, and managed lab IT infrastructure.',
    tags: ['Python', 'Java', 'C++', 'Generative AI', 'VEX Robotics'],
  },
  {
    id: 'oceanicai',
    period: '2025 – 2026',
    organization: 'William & Mary · NOAA (OceanicAI)',
    role: 'OceanicAI Fellow & Machine Learning Researcher',
    location: 'Virginia Beach, VA',
    scope:
      'Built HabCam computer vision, GNN, and time-gap-aware GRU pipelines cutting marine density prediction error by 57% (0.157 MAE); awarded Best Project (GNN Track).',
    tags: ['PyTorch', 'GNNs', 'Computer Vision', 'GRU', 'Python'],
  },
];

export const CORE_STACK: StackGroup[] = [
  {
    label: 'Languages',
    items: ['Python', 'TypeScript', 'Java', 'C++', 'JavaScript', 'C', 'SQL', 'Swift'],
  },
  {
    label: 'AI, ML & Robotics',
    items: [
      'AWS Bedrock',
      'AgentCore',
      'Agent 365',
      'AI Gateways',
      'Kong',
      'MCP',
      'RAG',
      'MLOps',
      'Azure',
      'Agentic AI',
      'PyTorch',
      'TensorFlow',
      'GNNs',
      'Computer Vision',
      'ROS2',
      'LiDAR & SLAM',
      'PPO / RL',
      'Gemini',
      'Claude',
      'Ollama',
    ],
  },
  {
    label: 'Cloud, Frameworks & Systems',
    items: [
      'React',
      'Node.js',
      'Spring Boot',
      'FastAPI',
      'PostgreSQL',
      'MongoDB',
      'AWS',
      'Microsoft Entra ID',
      'Docker',
      'Linux',
      'CI/CD',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  // ===== 6 FLAGSHIP PROJECTS =====
  {
    id: 'unmapped',
    index: '01',
    title: 'UnMapped',
    year: '2026',
    category: 'Robotics & Systems',
    blockTheme: 'cobalt',
    isFlagship: true,
    summary:
      'Accessibility-aware campus routing verified firsthand by a Unitree Go2 quadruped using 3D LiDAR, ROS2, and Gemini Vision-Language reasoning.',
    tags: ['ROS2 & LiDAR', 'Unitree Go2', 'Gemini', 'Mapbox', 'TypeScript'],
    award: {
      label: 'SpaceXAI Challenge Winner',
      event: 'HopHacks Fall 2026',
      logo: './content/images/badges/hophacks.png',
      coverLogo: true,
      isWinner: true,
    },
    heroImage: './content/images/project 16/cover.jpg',
    heroFit: 'cover',
    heroBg: '#030303',
    screenshots: [
      './content/images/project 16/1.png',
      './content/images/project 16/2.png',
      './content/images/project 16/3.png',
      './content/images/project 16/4.png',
      './content/images/project 16/5.png',
      './content/images/project 16/6.png',
      './content/images/project 16/7.png',
    ],
    caseStudy: {
      context:
        'Standard campus maps miss physical barriers such as stairs, narrow construction corridors, and unlit paths across mobility modes (walk, wheelchair, scooter, bicycle).',
      architecture:
        'Paired a Unitree Go2 quadruped capturing ROS2 LiDAR, IMU, and camera feeds with a Gemini Vision-Language pipeline and a custom Dijkstra router rendered on Mapbox 3D.',
      keyResult:
        'Won the SpaceXAI Challenge at HopHacks Fall 2026 with live robot-verified routing and an admin hazard publishing dashboard.',
    },
    stackGroups: {
      'Robotics & AI': ['Unitree Go2', 'ROS2', 'LiDAR & SLAM', 'Google Gemini (VLM)'],
      'Frontend & Mapping': ['React / React Native', 'TypeScript', 'Mapbox 3D', 'Vercel'],
      'Backend & Routing': ['Python', 'FastAPI', 'Custom Dijkstra', 'SQLite', 'Docker'],
    },
    links: {
      demoUrl: 'https://frontend-azure-tau-iei7tznkl2.vercel.app/',
      demoLabel: 'Live App',
      sourceUrl: 'https://devpost.com/software/unmapped-mwcu4f',
      sourceLabel: 'Devpost',
    },
  },
  {
    id: 'kodacare',
    index: '02',
    title: 'KodaCare',
    year: '2026',
    category: 'Agentic AI & ML',
    blockTheme: 'coral',
    isFlagship: true,
    summary:
      'Cross-platform Expo Go health companion using structured Gemini 2.0 Pro multimodal schemas to convert symptom photos and logs into clinical summaries.',
    tags: ['Gemini 2.0 Pro', 'Expo Go', 'React Native', 'Python Flask'],
    award: {
      label: '2nd Place · Healthcare Track',
      event: 'PatriotHacks 2026',
      logo: './content/images/badges/patriothacks.png',
      isWinner: true,
    },
    heroImage: './content/images/project 12/logo.png',
    heroFit: 'contain',
    heroBg: '#F9DFEE',
    screenshots: [
      './content/images/project 12/1.png',
      './content/images/project 12/2.png',
      './content/images/project 12/3.png',
      './content/images/project 12/4.png',
      './content/images/project 12/5.png',
      './content/images/project 12/6.png',
    ],
    caseStudy: {
      context:
        'Chronic illness patients often lose critical symptom timelines between appointments, creating diagnostic blind spots during short clinical visits.',
      architecture:
        'Built an iOS/Android Expo Go app backed by a Flask Singleton MongoDB service that passes voice notes and symptom photos into Gemini 2.0 Pro structured schemas.',
      keyResult:
        'Secured 2nd Place in the Healthcare Track at PatriotHacks 2026 with longitudinal Health Horizon charts, caregiver portal linking, and clinical summary exports.',
    },
    stackGroups: {
      'AI & Multimodal': ['Gemini 2.0 Pro', 'Vision Analysis', 'Audio Processing'],
      'Mobile Frontend': ['Expo Go', 'React Native', 'TypeScript'],
      'Backend & Storage': ['Python', 'Flask', 'MongoDB'],
    },
    links: {
      demoUrl: 'https://devpost.com/software/kodacare',
      demoLabel: 'Devpost',
      sourceUrl: 'https://github.com/ScarletWagon/KodaCare',
      sourceLabel: 'GitHub',
    },
  },
  {
    id: 'sports-analytics',
    index: '03',
    title: 'Multimodal Sports Analytics Agent',
    year: '2026',
    category: 'Agentic AI & ML',
    blockTheme: 'lime',
    isFlagship: true,
    summary:
      'AWS-deployed analytics agent aggregating player biometrics, GPS workload ratios, and injury history into cited injury-risk briefs.',
    tags: ['AWS', 'Predictive Modeling', 'Multimodal Data', 'Python'],
    award: {
      label: 'Presidio Future Built Award',
      event: 'Presidio',
      logo: './content/images/badges/presidio.svg',
      wideLogo: true,
      isWinner: true,
    },
    heroImage: './content/images/project 14/logo.png',
    heroFit: 'contain',
    heroBg: '#F5F8FE',
    screenshots: [
      './content/images/project 14/1.png',
      './content/images/project 14/2.png',
      './content/images/project 14/3.png',
      './content/images/project 14/4.png',
      './content/images/project 14/5.png',
      './content/images/project 14/6.png',
    ],
    caseStudy: {
      context:
        'High-frequency tournament schedules require coaching and medical staff to evaluate multi-source athlete fatigue and travel strain in real time.',
      architecture:
        'Orchestrated an AWS Bedrock and AgentCore pipeline combining biometric telemetry, travel logs, and workload ratios behind enterprise compliance guardrails.',
      keyResult:
        'Received the Presidio Future Built Award for producing cited predictive injury-risk profiles and an interactive World Cup readiness dashboard.',
    },
    stackGroups: {
      'AI & Guardrails': ['AWS Bedrock', 'AgentCore', 'Predictive Modeling'],
      'Data Pipeline': ['Python', 'Biometric Telemetry', 'Workload Ratios'],
      'Interface': ['Risk Intelligence Dashboard', 'HTML5 / JS'],
    },
    links: {
      demoUrl: './sports-analytics-demo.html',
      demoLabel: 'Interactive Demo',
      internalNote: 'Source private (Presidio internal project)',
    },
  },
  {
    id: 'traffic-controller',
    index: '04',
    title: 'TrafficSim Pro',
    year: '2025',
    category: 'Robotics & Systems',
    blockTheme: 'lavender',
    isFlagship: true,
    summary:
      'Multi-intersection traffic signal optimizer trained with Proximal Policy Optimization (PPO) to reduce lane queue buildup and vehicle wait times.',
    tags: ['RL / PPO', 'PyTorch', 'Simulation', 'Python'],
    award: {
      label: 'NDIA DoD Hackathon',
      event: 'NDIA',
      logo: './content/images/badges/ndia.svg',
      wideLogo: true,
    },
    heroImage: './content/images/project 15/logo.png',
    heroFit: 'contain',
    heroBg: '#1D2833',
    screenshots: [
      './content/images/project 15/1.png',
      './content/images/project 15/2.png',
      './content/images/project 15/3.png',
      './content/images/project 15/4.png',
    ],
    caseStudy: {
      context:
        'Fixed-cycle urban traffic signals cannot adapt dynamically to shifting directional demand and turn-lane congestion across multi-intersection corridors.',
      architecture:
        'Built a 2D discrete collision-aware intersection simulator paired with PPO and DQN reinforcement learning agents trained on FCPS signal timing distributions.',
      keyResult:
        'Presented at the NDIA DoD Hackathon, achieving a 42% wait-time reduction and 28% throughput gain on simulated corridors with live SVG flow telemetry.',
    },
    stackGroups: {
      'Reinforcement Learning': ['PPO', 'DQN', 'PyTorch', 'TensorFlow'],
      'Simulation Engine': ['Python', '2D Discrete Grid', 'V2I Speed Control'],
      'Telemetry': ['Live SVG Flow Analytics', 'Phase Override UI'],
    },
    links: {
      internalNote: 'Hackathon build (NDIA Geo-Spatial & Autonomous Systems)',
    },
  },
  {
    id: 'video-clipper',
    index: '05',
    title: 'Agentic Video Clipper',
    year: '2025',
    category: 'Agentic AI & ML',
    blockTheme: 'amber',
    isFlagship: true,
    summary:
      'Local-first highlight extraction pipeline combining faster-whisper word timestamps, Ollama LLM semantic segmentation, and ffmpeg slicing.',
    tags: ['Ollama', 'faster-whisper', 'Streamlit', 'ffmpeg', 'Python'],
    award: {
      label: 'Presidio Enterprise Build',
      event: 'Presidio',
      logo: './content/images/badges/presidio.svg',
      wideLogo: true,
    },
    heroImage: './content/images/project 13/logo.png',
    heroFit: 'contain',
    heroBg: '#FEFEFE',
    screenshots: [
      './content/images/project 13/1.png',
      './content/images/project 13/2.png',
      './content/images/project 13/3.png',
    ],
    caseStudy: {
      context:
        'Long-form meetings and video streams require substantial manual scrubbing to isolate topic-aligned highlights while filtering sensitive segments.',
      architecture:
        'Split the workflow into Ingestion and Planning agents using faster-whisper word timestamps, Map-Reduce LLM semantic chunking via Ollama/Bedrock, and ffmpeg rendering.',
      keyResult:
        'Scaled on AWS Bedrock and AgentCore for enterprise governance, cutting manual video clipping time by 50% across multi-hour recordings.',
    },
    stackGroups: {
      'Agents & Speech': ['Ollama', 'faster-whisper', 'Map-Reduce Chunking'],
      'Cloud & Media': ['AWS Bedrock', 'AgentCore', 'ffmpeg'],
      'App Layer': ['Python', 'Streamlit'],
    },
    links: {
      internalNote: 'Source private (Presidio internal project)',
    },
  },
  {
    id: 'inventory',
    index: '06',
    title: 'Smart Inventory Platform',
    year: '2025',
    category: 'Full-Stack',
    blockTheme: 'ink',
    isFlagship: true,
    summary:
      'Enterprise SKU tracking and automated restocking system built on Spring Boot, transactional PostgreSQL ledgers, and demand forecasting.',
    tags: ['Java', 'Spring Boot', 'PostgreSQL', 'REST API'],
    heroImage: './content/images/project 11/logo.png',
    heroFit: 'contain',
    heroBg: '#FFFFFF',
    screenshots: [
      './content/images/project 11/1.png',
      './content/images/project 11/2.png',
      './content/images/project 11/3.png',
      './content/images/project 11/4.png',
    ],
    caseStudy: {
      context:
        'Manual warehouse spreadsheets delay reorder triggers and introduce discrepancies across supplier lead times and SKU stock levels.',
      architecture:
        'Implemented a containerized Spring Boot REST API with PostgreSQL transactional inventory tables, MongoDB prediction logs, a React dashboard, and a Python forecasting service.',
      keyResult:
        'Delivered real-time stock alerts, role-based supplier management, and automated restock recommendations validated end-to-end in Docker.',
    },
    stackGroups: {
      Backend: ['Java', 'Spring Boot', 'REST API', 'Maven'],
      'Data & ML': ['PostgreSQL', 'MongoDB', 'Python Demand Forecasting'],
      'Frontend & Ops': ['React', 'Axios', 'Docker'],
    },
    links: {
      sourceUrl: 'https://github.com/ScarletWagon/Smart-Inventory-Platform',
      sourceLabel: 'GitHub',
    },
  },

  // ===== 10 ARCHIVE BUILDS (COMPACT INDEX) =====
  {
    id: 'data-structures-visualizer',
    index: '07',
    title: 'Data Structures Visualizer',
    year: '2025',
    category: 'Full-Stack',
    blockTheme: 'cobalt',
    isFlagship: false,
    summary:
      'Cross-platform Python and PyQt5 desktop application animating arrays, linked lists, stacks, queues, and trees step by step.',
    tags: ['Python', 'PyQt5', 'Algorithms'],
    heroImage: './content/images/project 1/logo.png',
    heroFit: 'contain',
    heroBg: '#FFFFFF',
    screenshots: [
      './content/images/project 1/1.png',
      './content/images/project 1/2.png',
      './content/images/project 1/3.png',
      './content/images/project 1/4.png',
    ],
    caseStudy: {
      context:
        'Students learning pointer manipulation and tree traversals benefit from interactive step-by-step state animations.',
      architecture:
        'Built modular canvas visualizers in Python and PyQt5 supporting live insert, delete, swap, and traversal controls.',
      keyResult:
        'Animated 8+ core data structures and algorithms with guided instructional walkthroughs.',
    },
    stackGroups: {
      Core: ['Python', 'PyQt5', 'Canvas Drawing', 'OOP'],
    },
    links: {
      sourceUrl: 'https://github.com/ScarletWagon/data-structures-visualizer',
      sourceLabel: 'GitHub',
    },
  },
  {
    id: 'aistudybuddy',
    index: '08',
    title: 'AI Study Buddy',
    year: '2025',
    category: 'Agentic AI & ML',
    blockTheme: 'coral',
    isFlagship: false,
    summary:
      'React study assistant generating adaptive flashcards, quizzes, and revision plans from imported notes via the Google Gemini API.',
    tags: ['React', 'Gemini API', 'JavaScript'],
    heroImage: './content/images/project 8/logo.png',
    heroFit: 'contain',
    heroBg: '#FBFAF9',
    screenshots: [
      './content/images/project 8/1.png',
      './content/images/project 8/2.png',
      './content/images/project 8/3.png',
      './content/images/project 8/4.png',
    ],
    caseStudy: {
      context:
        'Static flashcards fail to prioritize topics where a student repeatedly misses questions.',
      architecture:
        'Connected a responsive React client to the Gemini API to convert raw study notes into adaptive quiz decks and Q&A explanations.',
      keyResult:
        'Automated question generation, streak tracking, and targeted weak-area revision.',
    },
    stackGroups: {
      Stack: ['React', 'JavaScript', 'Google Gemini API', 'HTML5 / CSS3'],
    },
    links: {
      sourceUrl: 'https://github.com/ScarletWagon/AI-study-buddy',
      sourceLabel: 'GitHub',
    },
  },
  {
    id: 'calorictracker',
    index: '09',
    title: 'Caloric & Steps Tracker',
    year: '2025',
    category: 'Full-Stack',
    blockTheme: 'lime',
    isFlagship: false,
    summary:
      'Full-stack iOS SwiftUI app integrating Apple HealthKit background step delivery with a JWT-authenticated Node.js and MongoDB backend.',
    tags: ['SwiftUI', 'HealthKit', 'Node.js', 'MongoDB'],
    heroImage: './content/images/project 10/logo.png',
    heroFit: 'contain',
    heroBg: '#FFFFFF',
    screenshots: [
      './content/images/project 10/1.png',
      './content/images/project 10/2.png',
      './content/images/project 10/3.png',
      './content/images/project 10/4.png',
    ],
    caseStudy: {
      context:
        'Daily calorie and step goals require low-friction background syncing between on-device sensors and persistent cloud logs.',
      architecture:
        'Paired SwiftUI, HealthKit, and Keychain token storage with an Express REST API and MongoDB schemas.',
      keyResult:
        'Shipped 7-day interactive health charts, custom milestones, and multi-device synchronization.',
    },
    stackGroups: {
      iOS: ['SwiftUI', 'HealthKit', 'Keychain Services'],
      Backend: ['Node.js', 'Express', 'MongoDB', 'JWT'],
    },
    links: {
      sourceUrl: 'https://github.com/ScarletWagon/Caloric-Steps-Tracker-Ios-',
      sourceLabel: 'GitHub',
    },
  },
  {
    id: 'tvguardian',
    index: '10',
    title: 'TV Guardian',
    year: '2025',
    category: 'Full-Stack',
    blockTheme: 'lavender',
    isFlagship: false,
    summary:
      'Web-based parental control and usage logging platform for Samsung Tizen OS televisions with a real-time React remote client.',
    tags: ['React', 'Socket.IO', 'Tizen OS', 'Node.js'],
    heroImage: './content/images/project 9/logo.png',
    heroFit: 'contain',
    heroBg: '#FEFEFE',
    screenshots: [
      './content/images/project 9/1.png',
      './content/images/project 9/2.png',
      './content/images/project 9/3.png',
    ],
    caseStudy: {
      context:
        'Shared living-room smart TVs lack lightweight remote lock rules and session logs accessible from any browser.',
      architecture:
        'Built a Node.js and Socket.IO rules server coordinating a Tizen OS TV lock screen with a React remote dashboard.',
      keyResult:
        'Enabled real-time screen locking, activity logging, and instant remote unlock commands.',
    },
    stackGroups: {
      Stack: ['React', 'Node.js', 'Socket.IO', 'Tizen OS'],
    },
    links: {
      sourceUrl: 'https://github.com/ScarletWagon/Tv-Parental-Control',
      sourceLabel: 'GitHub',
    },
  },
  {
    id: 'classcast',
    index: '11',
    title: 'Class-Cast',
    year: '2024',
    category: 'Robotics & Systems',
    blockTheme: 'amber',
    isFlagship: false,
    summary:
      'Zero-internet LAN/WLAN peer-to-peer classroom file sharing server with end-to-end encryption and browser-based device discovery.',
    tags: ['Node.js', 'Socket.IO', 'WebSockets', 'LAN P2P'],
    heroImage: './content/images/project 7/logo.png',
    heroFit: 'contain',
    heroBg: '#162039',
    screenshots: [
      './content/images/project 7/1.png',
      './content/images/project 7/2.png',
      './content/images/project 7/3.png',
      './content/images/project 7/4.png',
    ],
    caseStudy: {
      context:
        'Offline or bandwidth-restricted labs need fast file distribution without relying on external cloud storage.',
      architecture:
        'Engineered a cross-platform Node.js and Socket.IO transfer service running entirely over local LAN/WLAN with zero client install.',
      keyResult:
        'Supported encrypted drag-and-drop large file transfers across Windows, Linux, and macOS browsers.',
    },
    stackGroups: {
      Stack: ['Node.js', 'Express', 'Socket.IO', 'WebSockets'],
    },
    links: {
      demoUrl: 'https://github.com/ScarletWagon/Class-Cast#readme',
      demoLabel: 'Docs',
      sourceUrl: 'https://github.com/ScarletWagon/Class-Cast',
      sourceLabel: 'GitHub',
    },
  },
  {
    id: 'urlshortner',
    index: '12',
    title: 'URL Shortener',
    year: '2024',
    category: 'Full-Stack',
    blockTheme: 'ink',
    isFlagship: false,
    summary:
      'Full-stack link shortening service with RESTful redirect endpoints, click analytics, and persistent MongoDB storage.',
    tags: ['Node.js', 'Express', 'MongoDB'],
    heroImage: './content/images/project 6/logo.png',
    heroFit: 'contain',
    heroBg: '#FFFFFF',
    screenshots: [
      './content/images/project 6/1.png',
      './content/images/project 6/2.png',
      './content/images/project 6/3.png',
    ],
    caseStudy: {
      context:
        'Built a lightweight URL management tool to inspect click counts and manage custom short slugs.',
      architecture:
        'Implemented an Express REST API backed by MongoDB collections and a vanilla HTML/CSS/JS frontend.',
      keyResult:
        'Delivered fast HTTP redirects with per-link usage tracking.',
    },
    stackGroups: {
      Stack: ['Node.js', 'Express', 'MongoDB', 'JavaScript'],
    },
    links: {
      sourceUrl: 'https://github.com/ScarletWagon/Url-Shortner',
      sourceLabel: 'GitHub',
    },
  },
  {
    id: 'todoapp',
    index: '13',
    title: 'To-Do App',
    year: '2024',
    category: 'Full-Stack',
    blockTheme: 'cobalt',
    isFlagship: false,
    summary:
      'Category-based task manager built with React, Material-UI, Node.js, MongoDB, and Google Drive synchronization.',
    tags: ['React', 'Node.js', 'Google Drive API', 'MongoDB'],
    heroImage: './content/images/project 4/2.png',
    heroFit: 'contain',
    heroBg: '#18191C',
    screenshots: [
      './content/images/project 4/2.png',
      './content/images/project 4/3.png',
      './content/images/project 4/4.png',
      './content/images/project 4/5.png',
    ],
    caseStudy: {
      context:
        'Task lists split across devices lose state without authenticated cloud backup.',
      architecture:
        'Combined a React Material-UI frontend with an Express/MongoDB JWT API and Google Drive backup integration.',
      keyResult:
        'Deployed live on GitHub Pages with categorized tasks and cloud synchronization.',
    },
    stackGroups: {
      Stack: ['React', 'Material-UI', 'Node.js', 'MongoDB', 'Google Drive API'],
    },
    links: {
      demoUrl: 'https://scarletwagon.github.io/To-Do-App/',
      demoLabel: 'Live App',
      sourceUrl: 'https://github.com/ScarletWagon/To-Do-App',
      sourceLabel: 'GitHub',
    },
  },
  {
    id: 'webcalendar',
    index: '14',
    title: 'Web Calendar',
    year: '2024',
    category: 'Full-Stack',
    blockTheme: 'coral',
    isFlagship: false,
    summary:
      'Customizable browser-based scheduling app supporting month, week, and day views with color-coded event management.',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    heroImage: './content/images/project 5/1.jpg',
    heroFit: 'contain',
    heroBg: '#FAECEB',
    screenshots: [
      './content/images/project 5/1.jpg',
      './content/images/project 5/2.png',
      './content/images/project 5/3.png',
    ],
    caseStudy: {
      context:
        'Needed a dependency-free browser scheduler with clear multi-scale time views.',
      architecture:
        'Built vanilla DOM calendar grid rendering with month, week, and day state transitions in JavaScript.',
      keyResult:
        'Published as a static web app with responsive views and color-coded event creation.',
    },
    stackGroups: {
      Stack: ['HTML5', 'CSS3', 'JavaScript'],
    },
    links: {
      demoUrl: 'https://scarletwagon.github.io/Web-Calendar/',
      demoLabel: 'Live App',
      sourceUrl: 'https://github.com/ScarletWagon/Web-Calendar',
      sourceLabel: 'GitHub',
    },
  },
  {
    id: 'portfolio-v1',
    index: '15',
    title: 'Portfolio v1',
    year: '2024',
    category: 'Full-Stack',
    blockTheme: 'lime',
    isFlagship: false,
    summary:
      'Previous static portfolio site built with HTML5, CSS3, glassmorphic cards, and an interactive HTML5 Canvas particle engine.',
    tags: ['HTML5', 'CSS3', 'Canvas API', 'JavaScript'],
    heroImage: './content/images/project 3/logo.png',
    heroFit: 'contain',
    heroBg: '#FEFEFE',
    screenshots: [
      './content/images/project 3/1.png',
      './content/images/project 3/2.png',
      './content/images/project 3/3.png',
      './content/images/project 3/4.png',
    ],
    caseStudy: {
      context:
        'First-generation static portfolio showcasing early full-stack and classroom projects.',
      architecture:
        'Authored custom vanilla JS modal routing and a 115-particle HTML5 Canvas simulation with mouse repulsion.',
      keyResult:
        'Served as the production archive migrated into this Swiss editorial v2 architecture.',
    },
    stackGroups: {
      Stack: ['HTML5', 'CSS3', 'JavaScript', 'Canvas API'],
    },
    links: {
      sourceUrl: 'https://github.com/ScarletWagon/portfolio-website',
      sourceLabel: 'GitHub',
    },
  },
  {
    id: 'flappy-bird',
    index: '16',
    title: 'Flappy Bird (Java)',
    year: '2024',
    category: 'Full-Stack',
    blockTheme: 'lavender',
    isFlagship: false,
    summary:
      'Object-oriented desktop arcade implementation in Java and Swing featuring custom 2D collision physics and high-score tracking.',
    tags: ['Java', 'Java Swing', 'OOP'],
    heroImage: './content/images/project 2/logo.png',
    heroFit: 'contain',
    heroBg: '#F4FEF6',
    screenshots: [
      './content/images/project 2/1.png',
      './content/images/project 2/2.png',
      './content/images/project 2/3.png',
      './content/images/project 2/4.png',
    ],
    caseStudy: {
      context:
        'Built to practice real-time game loops, frame-rate-consistent gravity, and bounding-box collision detection in Java.',
      architecture:
        'Structured separate rendering, physics tick, obstacle spawning, and score persistence classes using Java Swing.',
      keyResult:
        'Delivered smooth desktop gameplay with obstacle collision checks and score tracking.',
    },
    stackGroups: {
      Stack: ['Java', 'Java Swing', '2D Physics', 'OOP'],
    },
    links: {
      sourceUrl: 'https://github.com/ScarletWagon/Flappy-Bird--Java',
      sourceLabel: 'GitHub',
    },
  },
];
