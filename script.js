// ===== FIREFLIES ANIMATION REFACTORED (V2) =====

// Get the canvas element and its 2D rendering context
const canvas = document.getElementById('fireflies-bg');
const ctx = canvas.getContext('2d');

// Set initial canvas dimensions to match the window size
let width = window.innerWidth;
let height = window.innerHeight;
canvas.width = width;
canvas.height = height;

// ===== ANIMATION CONSTANTS (V2) =====
const FIREFLY_COUNT = 115;
const FIREFLY_MIN_RADIUS = 8;
const FIREFLY_MAX_RADIUS = 10;
const FIREFLY_MIN_SPEED = 15; // Pixels per second
const FIREFLY_MAX_SPEED = 30; // Pixels per second
const GLOW_MIN = 0.3;
const GLOW_MAX = 1.0;
const GLOW_SPEED = 0.005;
const MOUSE_REACT_DIST = 120;
const MOUSE_PUSH = 140; // Pushing force in pixels per second

// ===== MOUSE TRACKING =====
let mouse = { x: -1000, y: -1000 };

// ===== OFF-SCREEN CANVAS FOR PRE-RENDERING =====
const fireflyCanvas = document.createElement('canvas');
const fireflyCtx = fireflyCanvas.getContext('2d');
const fireflyBaseRadius = 20; // High-res radius for pre-rendering
fireflyCanvas.width = fireflyBaseRadius * 4;
fireflyCanvas.height = fireflyBaseRadius * 4;

// Pre-render the firefly glow
const gradient = fireflyCtx.createRadialGradient(
  fireflyBaseRadius * 2, fireflyBaseRadius * 2, 0,
  fireflyBaseRadius * 2, fireflyBaseRadius * 2, fireflyBaseRadius
);
gradient.addColorStop(0, 'rgba(110, 193, 228, 1)');
gradient.addColorStop(0.6, 'rgba(110, 193, 228, 0.5)');
gradient.addColorStop(1, 'rgba(110, 193, 228, 0)');

fireflyCtx.fillStyle = gradient;
fireflyCtx.shadowColor = 'rgba(110, 193, 228, 0.8)';
fireflyCtx.shadowBlur = 30;
fireflyCtx.beginPath();
fireflyCtx.arc(fireflyBaseRadius * 2, fireflyBaseRadius * 2, fireflyBaseRadius, 0, Math.PI * 2);
fireflyCtx.fill();


// ===== WINDOW RESIZE HANDLING =====
window.addEventListener('resize', () => {
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width;
  canvas.height = height;
});

// ===== MOUSE EVENT LISTENERS =====
let mouseUpdateTimeout;
document.addEventListener('mousemove', e => {
  if (!mouseUpdateTimeout) {
    mouseUpdateTimeout = setTimeout(() => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouseUpdateTimeout = null;
    }, 16);
  }
});

document.addEventListener('mouseleave', () => {
  mouse.x = -1000;
  mouse.y = -1000;
});

// ===== UTILITY FUNCTIONS =====
function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

// ===== FIREFLY CLASS (V2) =====
class Firefly {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = randomBetween(0, width);
    this.y = randomBetween(0, height);
    this.radius = randomBetween(FIREFLY_MIN_RADIUS, FIREFLY_MAX_RADIUS);
    this.angle = randomBetween(0, Math.PI * 2);
    this.speed = randomBetween(FIREFLY_MIN_SPEED, FIREFLY_MAX_SPEED);
    this.glow = randomBetween(GLOW_MIN, GLOW_MAX);
    this.glowDir = Math.random() > 0.5 ? 1 : -1;
    this.glowSpeed = randomBetween(0.5, 1.2);
    this.changeDirectionTimer = 0;
    this.maxChangeDirectionTime = randomBetween(300, 800);
  }

  update(deltaTime) {
    // Mouse interaction
    const dx = this.x - mouse.x;
    const dy = this.y - mouse.y;
    const distSquared = dx * dx + dy * dy;

    if (distSquared < MOUSE_REACT_DIST * MOUSE_REACT_DIST && mouse.x > 0) {
      const dist = Math.sqrt(distSquared);
      const force = (MOUSE_REACT_DIST - dist) / MOUSE_REACT_DIST;
      const angleFromMouse = Math.atan2(dy, dx);
      const pushForce = MOUSE_PUSH * force * deltaTime;
      this.x += Math.cos(angleFromMouse) * pushForce;
      this.y += Math.sin(angleFromMouse) * pushForce;
      this.angle = angleFromMouse;
      this.glow = Math.min(GLOW_MAX * 1.5, this.glow + 0.08);
    } else {
      // Natural movement
      this.x += Math.cos(this.angle) * this.speed * deltaTime;
      this.y += Math.sin(this.angle) * this.speed * deltaTime;

      // Glow
      this.glow += this.glowDir * GLOW_SPEED * this.glowSpeed;
      if (this.glow > GLOW_MAX || this.glow < GLOW_MIN) {
        this.glowDir *= -1;
      }
    }

    // Boundary check and reset
    if (this.x < -this.radius || this.x > width + this.radius || this.y < -this.radius || this.y > height + this.radius) {
      this.reset();
      // Place it on the opposite side for continuous flow
      if (this.x < -this.radius) this.x = width + this.radius;
      else if (this.x > width + this.radius) this.x = -this.radius;
      else if (this.y < -this.radius) this.y = height + this.radius;
      else if (this.y > height + this.radius) this.y = -this.radius;
    }
  }

  draw(ctx) {
    ctx.globalAlpha = this.glow;
    // Draw the pre-rendered firefly, scaling it to the firefly's radius
    // The source image is fireflyBaseRadius*4 wide, we draw it centered on the firefly's x/y
    const drawSize = this.radius * 2.5;
    ctx.drawImage(fireflyCanvas, this.x - drawSize / 2, this.y - drawSize / 2, drawSize, drawSize);
  }
}

// ===== ANIMATION LOOP (V2) =====
const fireflies = Array.from({ length: FIREFLY_COUNT }, () => new Firefly());
let lastTime = 0;

function animate(currentTime) {
  const deltaTime = (currentTime - lastTime) / 1000; // Time in seconds
  lastTime = currentTime;

  ctx.clearRect(0, 0, width, height);

  ctx.globalCompositeOperation = 'lighter'; // Brighter glow where fireflies overlap

  for (const f of fireflies) {
    f.update(deltaTime || 0); // deltaTime will be NaN on first frame
    f.draw(ctx);
  }

  ctx.globalCompositeOperation = 'source-over'; // Reset composite mode
  ctx.globalAlpha = 1; // Reset global alpha

  requestAnimationFrame(animate);
}

// Start the animation
requestAnimationFrame(animate);




// ===== PROJECT EXPANSION SYSTEM =====
// Simple fade in/out animation for project overlays

// Function to open project in full-screen overlay
function openProject(projectId) {
  // Get the clicked project card
  const projectCard = document.querySelector(`[data-project="${projectId}"]`);
  if (!projectCard) return;

  // Get the overlay and content elements
  const overlay = document.getElementById('project-overlay');

  // Load project data
  const projectData = getProjectData(projectId);
  if (!projectData) return;

  // Populate the Microsoft Store-style layout
  populateProjectContent(projectData);

  // Show the overlay with simple fade animation
  overlay.classList.add('active');

  // Prevent body scrolling when overlay is open
  document.body.style.overflow = 'hidden';
}

function createCornerRibbonBadge(award) {
  const badge = document.createElement('div');
  badge.className = 'corner-ribbon-badge';
  if (award.event) {
    badge.title = award.text ? `${award.event} — ${award.text}` : award.event;
  }

  const circle = document.createElement('span');
  circle.className = `corner-badge-circle${award.coverLogo ? ' corner-badge-circle--cover' : ''}`;

  const img = document.createElement('img');
  img.src = award.logo;
  img.alt = `${award.event || 'Event'} logo`;
  circle.appendChild(img);

  badge.appendChild(circle);
  badge.insertAdjacentHTML(
    'beforeend',
    `<svg class="corner-badge-ribbons" viewBox="0 0 44 40" aria-hidden="true">
      <polygon points="6,0 19,0 14,38 8,30 1,35" fill="#DC2626" stroke="#0A0A0A" stroke-width="1.8" stroke-linejoin="round"/>
      <polygon points="38,0 25,0 30,38 36,30 43,35" fill="#DC2626" stroke="#0A0A0A" stroke-width="1.8" stroke-linejoin="round"/>
    </svg>`
  );

  return badge;
}

function createAwardTextPill(text) {
  const pill = document.createElement('span');
  pill.className = 'award-text-pill';
  pill.textContent = text;
  return pill;
}

// Function to populate the Microsoft Store-style project content
function populateProjectContent(projectData) {
  // Update header title
  document.getElementById('project-title').textContent = projectData.title;

  // Update hero section
  const heroImageContainer = document.querySelector('.hero-image');
  const heroImageEl = document.getElementById('hero-image');
  heroImageEl.src = projectData.heroImage;
  heroImageEl.alt = projectData.title;
  document.getElementById('hero-title').textContent = projectData.title;

  if (projectData.heroImage && (projectData.heroImage.includes('project 14') || projectData.containHeroImage)) {
    heroImageContainer?.classList.add('contain-fit');
  } else {
    heroImageContainer?.classList.remove('contain-fit');
  }

  // Update prize badge in overlay
  const heroPrizeBadge = document.getElementById('hero-prize-badge');
  if (heroPrizeBadge) {
    heroPrizeBadge.innerHTML = '';
    if (projectData.award) {
      heroPrizeBadge.appendChild(createCornerRibbonBadge(projectData.award));
      const fullLabel = projectData.award.fullText ?? projectData.award.text;
      if (fullLabel) {
        heroPrizeBadge.appendChild(createAwardTextPill(fullLabel));
      }
      heroPrizeBadge.style.display = 'flex';
    } else {
      heroPrizeBadge.style.display = 'none';
    }
  }

  // Update action buttons
  const demoBtn = document.getElementById('demo-btn');
  const sourceBtn = document.getElementById('source-btn');

  if (projectData.demoUrl && projectData.demoUrl !== "") {
    demoBtn.style.display = '';
    demoBtn.href = projectData.demoUrl;
    demoBtn.target = "_blank";
    demoBtn.textContent = projectData.demoText || "Live Demo";
  } else {
    demoBtn.style.display = 'none';
  }

  sourceBtn.href = projectData.sourceUrl || "#";
  sourceBtn.target = (projectData.sourceUrl && projectData.sourceUrl !== "#") ? "_blank" : "_self";
  sourceBtn.textContent = projectData.sourceText || "View Source";

  // Update description
  document.getElementById('project-description').textContent = projectData.description;

  // Update features list
  const featuresList = document.getElementById('project-features');
  featuresList.innerHTML = '';
  projectData.features.forEach(feature => {
    const li = document.createElement('li');
    li.textContent = feature;
    featuresList.appendChild(li);
  });

  // Update screenshots
  const screenshotsGrid = document.getElementById('screenshots-grid');
  screenshotsGrid.innerHTML = '';
  projectData.screenshots.forEach(screenshot => {
    const img = document.createElement('img');
    img.src = screenshot;
    img.alt = 'Project Screenshot';
    screenshotsGrid.appendChild(img);
  });

  // Update technologies
  const techGrid = document.getElementById('tech-grid');
  techGrid.innerHTML = '';
  Object.entries(projectData.technologies).forEach(([category, techs]) => {
    const techItem = document.createElement('div');
    techItem.className = 'tech-item';

    const h4 = document.createElement('h4');
    h4.textContent = category;

    const ul = document.createElement('ul');
    techs.forEach(tech => {
      const li = document.createElement('li');
      li.textContent = tech;
      ul.appendChild(li);
    });

    techItem.appendChild(h4);
    techItem.appendChild(ul);
    techGrid.appendChild(techItem);
  });
}

// Function to close the project overlay
function closeProject() {
  const overlay = document.getElementById('project-overlay');

  // Hide overlay with simple fade animation
  overlay.classList.remove('active');

  // Re-enable body scrolling
  document.body.style.overflow = '';
}

// Function to get project data based on project ID
function getProjectData(projectId) {
  const projects = {
    unmapped: {
      title: "UnMapped",
      award: {
        text: "SpaceXAI Challenge Winner",
        fullText: "SpaceXAI Challenge Winner · HopHacks Fall 2026",
        logo: "content/images/badges/hophacks.png",
        event: "HopHacks",
        coverLogo: true
      },
      heroImage: "content/images/project 16/cover.jpg",
      description: "UnMapped patches Google Maps with real campus data: accessibility-aware routes for disabled students and hidden shortcuts for everyone else — verified firsthand by a Unitree Go2 robot dog. Built for HopHacks Fall 2026, where it won the SpaceXAI Challenge, it pairs a custom Dijkstra routing engine weighted by physical terrain observations with ROS2 LiDAR/IMU analysis and Vision-Language Models (VLM) to surface stairs, narrow corridors, construction zones, and nighttime safety conditions.",
      features: [
        "Winner of the SpaceXAI Challenge at HopHacks Fall 2026",
        "Tailored campus routing by mobility mode (Walk, Wheelchair, Scooter, Bicycle) and Day/Night safety conditions",
        "Physical route verification using a Unitree Go2 robot dog capturing LiDAR, IMU, and camera feeds via ROS2",
        "Vision-Language Model (VLM) pipeline extracting semantic barriers (stairs, construction fencing, parked vehicles, puddles) with severity scoring",
        "Custom Dijkstra-based routing algorithm weighted by verified robot observations and campus accessibility layers on Mapbox",
        "Community route suggestion tool allowing students to trace and submit shortcuts or accessibility notes directly on the 3D map",
        "Admin operations dashboard for publishing robot-verified walkways and reviewing community hazard reports"
      ],
      screenshots: [
        "content/images/project 16/1.png",
        "content/images/project 16/2.png",
        "content/images/project 16/3.png",
        "content/images/project 16/4.png",
        "content/images/project 16/5.png",
        "content/images/project 16/6.png",
        "content/images/project 16/7.png"
      ],
      technologies: {
        "Robotics & AI": ["Unitree Go2", "ROS2", "LiDAR & SLAM", "Google Gemini (VLM)", "Computer Vision", "GNN"],
        "Frontend & Mapping": ["React / React Native", "TypeScript", "Mapbox 3D", "Vercel"],
        "Backend & Routing": ["Python", "FastAPI", "Node.js", "Custom Dijkstra Routing", "SQLite", "Docker"],
        "Key Highlights": ["SpaceXAI Challenge Winner (HopHacks)", "Robot-Verified Accessibility", "Live Campus Navigation"]
      },
      demoUrl: "https://devpost.com/software/unmapped-mwcu4f",
      demoText: "View on Devpost",
      sourceUrl: "https://frontend-azure-tau-iei7tznkl2.vercel.app/",
      sourceText: "Try It Out"
    },
    kodacare: {
      title: "KodaCare",
      award: {
        text: "2nd Place · Healthcare Track",
        fullText: "2nd Place - Healthcare Track · PatriotHacks 2026",
        logo: "content/images/badges/patriothacks.png",
        event: "PatriotHacks"
      },
      heroImage: "content/images/project 12/logo.png",
      description: "A multimodal health companion built with Expo Go for robust cross-platform support on iOS and Android. KodaCare is designed to automate chronic illness tracking, securing 2nd Place in the Healthcare Track at PatriotHacks 2026. Rather than relying on standard backend pipelines, it heavily integrates Gemini 2.0 Pro's native multimodal analysis to convert unstructured audio and symptom imagery into structured clinical insights, while seamlessly managing longitudinal records.",
      features: [
        "Secured 2nd Place in the Healthcare Track (HackFax x PatriotHacks 2026)",
        "Built natively for cross-platform deployment on both iOS and Android using Expo Go",
        "A multimodal health companion designed to automate chronic illness tracking by capturing real-time wellness data to bridge blind spots between physician visits",
        "Integrated Gemini 2.0 Pro to perform native multimodal analysis, converting unstructured audio notes and symptom imagery into structured clinical insights",
        "Developed an intelligent logic system that automatically organizes disjointed updates into cohesive medical histories for improved diagnostic accuracy",
        "Interactive 'Health Horizon' dashboard tracking pain location, severity, and symptom progression over time",
        "Secure Partner Portal with 6-digit link connecting patients with family or caregivers, delivering actionable daily support tips",
        "Automated Clinical Summary Export to eliminate White Coat Syndrome during physician appointments"
      ],
      screenshots: [
        "content/images/project 12/1.png",
        "content/images/project 12/2.png",
        "content/images/project 12/3.png",
        "content/images/project 12/4.png",
        "content/images/project 12/5.png",
        "content/images/project 12/6.png"
      ],
      technologies: {
        "AI & Multimodal": ["Gemini 2.0 Pro", "Multimodal Vision Analysis", "Audio & Voice Processing", "Context Linker Engine"],
        "Frontend & Mobile": ["Expo Go", "React Native", "Cross-Platform (iOS/Android)", "TypeScript", "Microphone & Camera APIs"],
        "Backend": ["Python", "Flask", "Singleton Database Manager", "MongoDB"],
        "Key Highlights": ["2nd Place - Healthcare Track (PatriotHacks 2026)", "Devpost Featured Project", "Longitudinal Health Records"]
      },
      demoUrl: "https://devpost.com/software/kodacare",
      demoText: "View on Devpost",
      sourceUrl: "https://github.com/ScarletWagon/KodaCare"
    },
    "video-clipper": {
      title: "Agentic Video Clipper",
      award: {
        text: "",
        fullText: "",
        logo: "content/images/badges/presidio.svg",
        event: "Presidio"
      },
      heroImage: "content/images/project 13/logo.png",
      description: "An AI-powered local application that completely revolutionizes how content creators extract highlights from long-form videos. Built using Streamlit and dual intelligent agents (Ingestion and Planning), it automatically downloads YouTube videos, transcribes the audio, and uses a local LLM to find and extract the perfect clips based on simple text prompts. The final production solution was fully implemented and scaled on AWS using AWS Bedrock and Agent Core to ensure robust enterprise governance and security.",
      features: [
        "Fully implemented in AWS using AWS Bedrock and Agent Core to securely scale generative AI capabilities",
        "Dual intelligent agent architecture (Ingestion and Planning) for autonomous highlight extraction",
        "Transcribes video using faster-whisper to generate precise word-level timestamps",
        "Planning Agent utilizes a Map-Reduce chunking strategy to process hours of video without context loss",
        "Automated video cutting and merging using ffmpeg based on semantic text prompts"
      ],
      screenshots: [
        "content/images/project 13/1.png",
        "content/images/project 13/2.png",
        "content/images/project 13/3.png"
      ],
      technologies: {
        "AI & Machine Learning": ["Ollama", "faster-whisper", "Local LLMs", "Dual Agent Architecture"],
        "Backend & Infrastructure": ["AWS Bedrock", "Agent Core", "Python", "Streamlit", "ffmpeg", "Map-Reduce"],
        "Key Highlights": ["Fully Implemented in AWS", "Automated Video Editing", "Semantic Timestamping"]
      },
      demoUrl: "#",
      demoText: "Video Walkthrough",
      sourceUrl: "#",
      sourceText: "No Source (Internal Project)"
    },
    "sports-analytics": {
      title: "Multimodal Sports Analytics Agent",
      award: {
        text: "Presidio Future Built Award",
        fullText: "Presidio Future Built Award",
        logo: "content/images/badges/presidio.svg",
        event: "Presidio"
      },
      heroImage: "content/images/project 14/logo.png",
      description: "A highly intelligent multimodal sports analytics agent that aggregates player health metrics, environmental conditions, travel logs, and training data. It generates predictive injury risk profiles to optimize team readiness for high-intensity match schedules such as the World Cup.",
      features: [
        "Aggregates multimodal data including health metrics, environmental conditions, and travel logs",
        "Generates predictive injury risk profiles for professional athletes",
        "Optimizes team readiness for high-intensity, year-round club match schedules",
        "Architected with robust AI guardrails for secure sports media deployments",
        "Interactive dashboard displaying player risk, workload, and intelligence metrics"
      ],
      screenshots: [
        "content/images/project 14/1.png",
        "content/images/project 14/2.png",
        "content/images/project 14/3.png",
        "content/images/project 14/4.png",
        "content/images/project 14/5.png",
        "content/images/project 14/6.png"
      ],
      technologies: {
        "AI & Machine Learning": ["Predictive Modeling", "Multimodal Analytics", "AWS Bedrock", "Agent Core"],
        "Data Engineering": ["Health Metrics Aggregation", "Travel & Environmental Logs", "Workload Tracking"],
        "Key Highlights": ["World Cup Readiness", "Predictive Injury Risk", "Comprehensive Dashboard"]
      },
      demoUrl: "#",
      demoText: "Video Walkthrough",
      sourceUrl: "#",
      sourceText: "No Source (Internal Project)"
    },

    "traffic-controller": {
      title: "TrafficSim Pro - Autonomous Traffic Light Optimization with Deep Reinforcement Learning",
      award: {
        text: "",
        fullText: "",
        logo: "content/images/badges/ndia.svg",
        event: "NDIA",
        wideLogo: true
      },
      heroImage: "content/images/project 15/logo.png",
      description: "Discrete grid-based multi-agent traffic simulation and deep RL signal controller reducing urban intersection wait times by 42%.",
      features: [
        "Built an interactive 2D discrete simulation engine modeling 4-way multi-lane intersections with discrete collision avoidance, turn-lane mechanics, and configurable vehicle arrival distributions.",
        "Trained Deep Reinforcement Learning agents (PPO / DQN) using custom state-space feature vectors to dynamically dispatch green waves.",
        "Achieved a 42% reduction in average vehicle wait times and a 28% increase in corridor throughput compared to traditional fixed-cycle and actuated signal timings.",
        "Designed a high-performance telemetry dashboard featuring live SVG flow analytics, real-time FPS rendering, manual phase override controls, and automated policy reward evaluation."
      ],
      screenshots: [
        "content/images/project 15/1.png",
        "content/images/project 15/2.png",
        "content/images/project 15/3.png",
        "content/images/project 15/4.png"
      ],
      technologies: {
        "AI & Machine Learning": ["Deep Reinforcement Learning", "PPO", "DQN", "Custom State-Space Features"],
        "Simulation & Engine": ["2D Discrete Grid Engine", "Multi-Agent Simulation", "Collision Avoidance"],
        "Dashboard & Analytics": ["High-Performance Telemetry", "Live SVG Flow Analytics", "Real-Time Rendering"]
      },
      demoUrl: "index.html",
      demoText: "Live Demo",
      sourceUrl: "#",
      sourceText: "No Source (Internal Project)"
    },

    ecommerce: {
      title: "Data Structures Visualizer",
      heroImage: "content/images/project 1/logo.png",
      description: "A full Python build project that visualizes data structures like linked lists, stacks, queues, trees and more. This interactive application helps students and developers understand complex data structures through visual representation.",
      features: [
        "Interactive visualization of data structures",
        "Linked lists, stacks, queues, and trees",
        "Step-by-step animation of operations",
        "Educational tool for learning algorithms",
        "Python-based implementation with GUI",
        "Real-time data structure manipulation",
        "User-friendly interface for beginners"
      ],
      screenshots: [
        "content/images/project 1/1.png",
        "content/images/project 1/2.png",
        "content/images/project 1/3.png",
        "content/images/project 1/4.png"
      ],
      technologies: {
        "Frontend": ["Python", "PyQt5, GUI Framework, Canvas Drawing"],
        "Backend": ["Python", "Data Structures, Algorithms", "Object-Oriented Programming"],
        "Features": ["Interactive Animations", "Educational Content", "Real-time Updates", "Cross-platform Support"]
      },
      demoUrl: "",
      sourceUrl: "https://github.com/ScarletWagon/data-structures-visualizer"
    },

    taskmanager: {
      title: "Flappy Bird Game",
      heroImage: "content/images/project 2/logo.png",
      description: "The classic flappy bird game built with Java and Java Swing. A complete implementation featuring smooth gameplay, collision detection, and score tracking with a nostalgic retro feel.",
      features: [
        "Classic Flappy Bird gameplay mechanics",
        "Smooth bird animation and physics",
        "Collision detection with pipes",
        "Score tracking and high score system",
        "Java Swing GUI implementation",
        "Object-oriented programming design",
        "Cross-platform Java compatibility"
      ],
      screenshots: [
        "content/images/project 2/1.png",
        "content/images/project 2/2.png",
        "content/images/project 2/3.png",
        "content/images/project 2/4.png"
      ],
      technologies: {
        "Frontend": ["Java", "Java Swing", "GUI Components", "Physics2D"],
        "Backend": ["Java", "Game Logic", "Physics Engine", "Object-Oriented Design"],
        "Features": ["Game Loop", "Collision Detection", "Score System", "Cross-platform"]
      },
      demoUrl: "",
      sourceUrl: "https://github.com/ScarletWagon/Flappy-Bird--Java"
    },

    portfolio: {
      title: "Portfolio Website",
      heroImage: "content/images/project 3/logo.png",
      description: "This interactive portfolio website with animated fireflies background. Features a modern, responsive design with smooth animations and professional presentation of skills and projects.",
      features: [
        "Dynamic fireflies animation with mouse interaction",
        "Responsive design for all device sizes",
        "Smooth animations and transitions",
        "Glass-morphism effects and modern UI",
        "Interactive project showcase",
        "Professional typography and spacing",
        "Cross-browser compatibility"
      ],
      screenshots: [
        "content/images/project 3/1.png",
        "content/images/project 3/2.png",
        "content/images/project 3/3.png",
        "content/images/project 3/4.png"
      ],
      technologies: {
        "Frontend": ["HTML5", "CSS3", "JavaScript (ES6+)", "Canvas API"],
        "Styling": ["CSS Grid", "Flexbox", "CSS Animations", "Backdrop Filter"],
        "Features": ["Responsive Design", "Interactive Animations", "Modern UI/UX", "Cross-browser Support"]
      },
      demoUrl: "#",
      sourceUrl: "https://github.com/ScarletWagon/portfolio-website"
    },

    todoapp: {
      title: "To-Do App",
      heroImage: "content/images/project 4/1.png",
      description: "A modern, category-based to-do application with Google Drive synchronization and personalization features. Built with React, Node.js, and MongoDB, this app provides a seamless task management experience with cloud backup capabilities.",
      features: [
        "Category-based task organization",
        "Google Drive synchronization",
        "Personalization and customization options",
        "Real-time updates and notifications",
        "Responsive design for all devices",
        "User authentication and data persistence",
        "Modern UI with intuitive navigation"
      ],
      screenshots: [
        "content/images/project 4/2.png",
        "content/images/project 4/3.png",
        "content/images/project 4/4.png",
        "content/images/project 4/5.png"
      ],
      technologies: {
        "Frontend": ["React.js", "Material-UI", "React Router"],
        "Backend": ["Node.js", "Express.js", "JWT Authentication", "RESTful API"],
        "Database": ["MongoDB", "Mongoose ODM", "Cloud Storage"],
        "Services": ["Google Drive API", "Cloud Sync", "Real-time Updates"]
      },
      demoUrl: "https://scarletwagon.github.io/To-Do-App/",
      sourceUrl: "https://github.com/ScarletWagon/To-Do-App"
    },
    webcalendar: {
      title: "Web Calendar",
      heroImage: "content/images/project 5/1.jpg",
      description: "A web-based customizable calendar for managing events and schedules. Features month, week, and day views, event creation, and responsive design.",
      features: [
        "Customizable event creation and editing",
        "Month, week, and day calendar views",
        "Responsive design for all devices",
        "Event color coding",
        "Navigation between dates",
        "Modern and clean UI"
      ],
      screenshots: [
        "content/images/project 5/1.jpg",
        "content/images/project 5/2.png",
        "content/images/project 5/3.png",
        "content/images/project 5/2.png"
      ],
      technologies: {
        "Frontend": ["HTML5", "CSS3", "JavaScript"],
        "Features": ["Responsive Design", "Event Management", "Modern UI"]
      },
      demoUrl: "https://scarletwagon.github.io/Web-Calendar/",
      sourceUrl: "https://github.com/ScarletWagon/Web-Calendar"
    },
    urlshortner: {
      title: "Url-Shortner",
      heroImage: "content/images/project 6/logo.png",
      description: "A web-based URL link shortener with a full-stack implementation. Easily shorten long URLs, track usage, and manage your links with a modern interface.",
      features: [
        "Shorten long URLs to simple links",
        "Automatic redirection from short to long URLs",
        "View usage statistics for each link",
        "User-friendly and responsive interface",
        "MongoDB backend for persistent storage",
        "RESTful API for link management"
      ],
      screenshots: [
        "content/images/project 6/1.png",
        "content/images/project 6/2.png",
        "content/images/project 6/3.png",
        "content/images/project 6/logo.png"
      ],
      technologies: {
        "Frontend": ["HTML5", "CSS3", "JavaScript"],
        "Backend": ["Node.js", "Express.js", "MongoDB"],
        "Features": ["RESTful API", "URL Redirection", "Usage Stats"]
      },
      demoUrl: "",
      sourceUrl: "https://github.com/ScarletWagon/Url-Shortner"
    },
    classcast: {
      title: "Class-Cast",
      heroImage: "content/images/project 7/logo.png",
      description: "Class-Cast is a secure, cross-platform file sharing application designed for classrooms and educational environments where traditional internet-based solutions are unavailable or impractical. It enables teachers and students to share files quickly and safely over LAN or WLAN, making it ideal for schools, workshops, and training sessions. With a focus on privacy, ease of use, and reliability, Class-Cast bridges the gap in digital resource sharing in offline or restricted network settings.",
      features: [
        "Peer-to-peer file sharing over LAN/WLAN with no internet required",
        "End-to-end encryption for secure transfers",
        "User-friendly interface for teachers and students",
        "Drag-and-drop file upload and download",
        "Automatic device discovery on the local network",
        "Supports all file types and large file transfers",
        "Cross-platform: works on Windows, Linux, and macOS",
        "No installation required for clients (runs from browser)",
        "Real-time transfer progress and notifications",
        "Open source and customizable for institutional needs"
      ],
      screenshots: [
        "content/images/project 7/1.png",
        "content/images/project 7/2.png",
        "content/images/project 7/3.png",
        "content/images/project 7/4.png"
      ],
      technologies: {
        "Frontend": ["HTML5", "CSS3", "JavaScript (ES6+)", "WebSockets"],
        "Backend": ["Node.js", "Express.js", "Socket.IO"],
        "Security": ["End-to-End Encryption", "LAN/WLAN Only"],
        "Platform": ["Windows", "Linux", "macOS"]
      },
      demoUrl: "https://github.com/ScarletWagon/Class-Cast#readme",
      sourceUrl: "https://github.com/ScarletWagon/Class-Cast"
    },
    calorictracker: {
      title: "Caloric & Steps Tracker",
      heroImage: "content/images/project 10/logo.png",
      description: "A comprehensive full-stack iOS health application designed to track daily calories and steps with seamless HealthKit integration. Built with SwiftUI for the frontend and a robust Node.js/Express backend with MongoDB, this app offers real-time health data visualization, milestone tracking, and custom goal setting for a complete wellness experience.",
      features: [
        "Secure user authentication with JWT and Keychain storage",
        "Real-time dashboard showing calories, steps, and daily progress",
        "HealthKit integration for automatic step counting and background delivery",
        "Interactive charts visualizing the last 7 days of health data",
        "Milestone tracking with both default and custom user-defined goals",
        "Manual step logging for activities not tracked by HealthKit",
        "Dark mode support with modern iOS design language",
        "RESTful API with comprehensive endpoints for all data operations",
        "MongoDB database with optimized schemas for health data",
        "Background health data synchronization",
        "Progress analytics and achievement system",
        "Cross-platform backend supporting multiple iOS devices"
      ],
      screenshots: [
        "content/images/project 10/1.png",
        "content/images/project 10/2.png",
        "content/images/project 10/3.png",
        "content/images/project 10/4.png"
      ],
      technologies: {
        "iOS Frontend": ["SwiftUI", "HealthKit", "Charts Framework", "Keychain Services"],
        "Backend": ["Node.js", "Express.js", "MongoDB", "JWT Authentication"],
        "APIs": ["RESTful API", "HealthKit Background Delivery", "Secure Token Management"],
        "Features": ["Real-time Data Sync", "Milestone Tracking", "Custom Goals", "Dark Mode"]
      },
      demoUrl: "",
      sourceUrl: "https://github.com/ScarletWagon/Caloric-Steps-Tracker-Ios-"
    },
    tvguardian: {
      title: "TV Guardian",
      heroImage: "content/images/project 9/logo.png",
      description: "TV Guardian is a web-based application designed to control and monitor TV usage, particularly for Samsung TVs running Tizen OS. It features a backend server to manage rules and logging, a TV-side app that displays a lock screen, and a remote control app for unlocking and viewing activity.",
      features: [
        "Parental control for Tizen OS (Samsung TVs)",
        "Real-time TV usage logging",
        "Remote control app to unlock TV and view logs",
        "Node.js backend for rules and violations management",
        "Web-based TV client and remote control",
        "Designed for Tizen API integration",
        "Real-time communication between remote and TV"
      ],
      screenshots: [
        "content/images/project 9/1.png",
        "content/images/project 9/2.png",
        "content/images/project 9/3.png",
        "content/images/project 9/logo.png"
      ],
      technologies: {
        "Frontend": ["React.js", "HTML5", "CSS3", "JavaScript"],
        "Backend": ["Node.js", "Express.js", "Socket.IO"],
        "Platform": ["Tizen OS", "Web Browser"],
        "Features": ["Parental Controls", "Activity Logging", "Real-time Updates"]
      },
      demoUrl: "",
      sourceUrl: "https://github.com/ScarletWagon/Tv-Parental-Control"
    },
    aistudybuddy: {
      title: "AI Study Buddy",
      heroImage: "content/images/project 8/logo.png",
      description: "AI Study Buddy is an AI-powered study assistant designed to help students learn smarter, not harder. It offers intelligent flashcards, adaptive quizzes, and personalized study plans, leveraging artificial intelligence to identify knowledge gaps and optimize revision. With a clean, modern interface and seamless integration of AI tools, it transforms the way students prepare for exams and master new material.",
      features: [
        "Create and manage smart flashcards with AI-generated hints",
        "Adaptive quizzes that focus on weak areas",
        "Personalized study plans based on progress and goals",
        "Natural language Q&A with AI explanations",
        "Import notes and generate study questions automatically",
        "Track learning streaks and performance analytics",
        "Collaborative study groups and shared decks",
        "Responsive, mobile-friendly design",
        "Dark mode and accessibility options",
        "Open source and privacy-focused"
      ],
      screenshots: [
        "content/images/project 8/1.png",
        "content/images/project 8/2.png",
        "content/images/project 8/3.png",
        "content/images/project 8/4.png"
      ],
      technologies: {
        "Frontend": ["React", "JavaScript (ES6+)", "HTML5", "CSS3"],
        "AI": ["Google Gemini API", "Natural Language Processing"],
        "Features": ["Flashcards", "Quizzes", "Personalized Plans", "Analytics"]
      },
      demoUrl: "",
      sourceUrl: "https://github.com/ScarletWagon/AI-study-buddy"
    },

    inventory: {
      title: "Smart Inventory Platform",
      heroImage: "content/images/project 11/logo.png",
      description: "A comprehensive Inventory & Supply Optimization System built with Java, Spring Boot, and React.js. This full-stack application provides real-time inventory tracking, supplier management, and automated restocking capabilities. The system integrates a Python-based AI/ML engine for demand forecasting and supplier optimization, significantly improving restock timing and cost efficiency.",
      features: [
        "Real-time inventory tracking and management",
        "Automated restocking with intelligent demand forecasting",
        "Supplier management and optimization",
        "Python-based AI/ML engine for predictive analytics",
        "Responsive React.js frontend with dynamic forms and charts",
        "RESTful API with comprehensive endpoints",
        "Dual database architecture (PostgreSQL + MongoDB)",
        "Docker containerized deployment",
        "Interactive data visualization and reporting",
        "Comprehensive testing with Postman",
        "Real-time notifications and alerts",
        "Multi-user role-based access control"
      ],
      screenshots: [
        "content/images/project 11/1.png",
        "content/images/project 11/2.png",
        "content/images/project 11/3.png",
        "content/images/project 11/4.png"
      ],
      technologies: {
        "Backend": ["Java", "Spring Boot", "Maven", "RESTful API"],
        "Frontend": ["React.js", "JavaScript", "Axios", "Interactive Charts"],
        "Database": ["PostgreSQL", "MongoDB", "Data Persistence"],
        "AI/ML": ["Python", "Machine Learning", "Demand Forecasting"],
        "DevOps": ["Docker", "Containerization", "Postman Testing"]
      },
      demoUrl: "",
      sourceUrl: "https://github.com/ScarletWagon/Smart-Inventory-Platform"
    }
  };

  return projects[projectId] || null;
}

// ===== SCREENSHOT EXPAND FUNCTIONALITY =====
function createScreenshotOverlay() {
  let overlay = document.getElementById('screenshot-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'screenshot-overlay';
    overlay.style.position = 'fixed';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100vw';
    overlay.style.height = '100vh';
    overlay.style.background = 'rgba(0,0,0,0.95)';
    overlay.style.display = 'flex';
    overlay.style.alignItems = 'center';
    overlay.style.justifyContent = 'center';
    overlay.style.zIndex = '2000';
    overlay.style.opacity = '0';
    overlay.style.transition = 'opacity 0.2s';
    overlay.style.visibility = 'hidden';
    overlay.innerHTML = '<img id="screenshot-expanded" style="max-width: 90vw; max-height: 90vh; width: auto; height: auto; border-radius: 12px; box-shadow: 0 0 40px rgba(0,0,0,0.5); cursor: pointer;" />';
    document.body.appendChild(overlay);
    // Close on click outside image
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeScreenshotOverlay();
    });
    // Close on Escape
    document.addEventListener('keydown', function escListener(e) {
      if (e.key === 'Escape' && overlay.style.visibility === 'visible') closeScreenshotOverlay();
    });
    // Close on click of the image itself
    overlay.querySelector('#screenshot-expanded').addEventListener('click', function (e) {
      e.stopPropagation();
      closeScreenshotOverlay();
    });
  }
  return overlay;
}

function openScreenshotOverlay(src) {
  const overlay = createScreenshotOverlay();
  const img = overlay.querySelector('#screenshot-expanded');
  img.src = src;
  overlay.style.visibility = 'visible';
  overlay.style.opacity = '1';
  document.body.style.overflow = 'hidden';
}

function closeScreenshotOverlay() {
  const overlay = document.getElementById('screenshot-overlay');
  if (overlay) {
    overlay.style.opacity = '0';
    setTimeout(() => {
      overlay.style.visibility = 'hidden';
      document.body.style.overflow = '';
    }, 200);
  }
}

// Add click listeners to screenshots after project content is populated
function addScreenshotExpandListeners() {
  const screenshotsGrid = document.getElementById('screenshots-grid');
  if (!screenshotsGrid) return;
  screenshotsGrid.querySelectorAll('img').forEach(img => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', function (e) {
      e.stopPropagation();
      openScreenshotOverlay(img.src);
    });
  });
}

// Patch populateProjectContent to call addScreenshotExpandListeners
const origPopulateProjectContent = populateProjectContent;
populateProjectContent = function (projectData) {
  origPopulateProjectContent(projectData);
  addScreenshotExpandListeners();
};

// ===== DOM CONTENT LOADED EVENT LISTENER =====
// Initialize all interactive functionality when the page loads
document.addEventListener('DOMContentLoaded', function () {
  // ===== TAB NAVIGATION FUNCTIONALITY =====
  // Get all tab buttons and tab content panes
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  // Add click event listener to each tab button
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab'); // Get the target tab ID

      // Remove active class from all buttons and panes
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));

      // Add active class to clicked button and corresponding pane
      btn.classList.add('active');
      document.getElementById(targetTab).classList.add('active');
    });
  });

  // ===== PROJECT CARD INTERACTIONS =====
  // Render separate corner badge + translucent award pill and add click listeners
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach(card => {
    const projectId = card.getAttribute('data-project'); // Get project ID from data attribute
    const projectData = projectId ? getProjectData(projectId) : null;
    if (projectData?.award) {
      card.appendChild(createCornerRibbonBadge(projectData.award));
      if (projectData.award.text) {
        const thumbEl = card.querySelector('.project-thumbnail');
        if (thumbEl) {
          thumbEl.appendChild(createAwardTextPill(projectData.award.text));
        }
      }
    }
    card.addEventListener('click', () => {
      if (projectId) {
        openProject(projectId); // Open the project overlay
      }
    });
  });

  // ===== PROJECT OVERLAY INTERACTIONS =====
  // Get the project overlay element
  const overlay = document.getElementById('project-overlay');

  // Close overlay when clicking outside the content area
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      closeProject(); // Close the overlay
    }
  });

  // Close overlay when pressing the Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) {
      closeProject(); // Close the overlay
    }
  });

  // ===== SKILL CARDS INTERACTIONS =====
  // Add hover effects and animations to skill cards
  initializeSkillCards();
});

// ===== SKILL CARDS FUNCTIONALITY =====
// Initialize interactive features for skill cards (optimized)
function initializeSkillCards() {
  // Get all skill cards once and cache the selection
  const skillCards = document.querySelectorAll('.skill-card');

  // Add click event for additional interaction (optional)
  document.addEventListener('click', (e) => {
    const card = e.target.closest('.skill-card');
    if (card) {
      // Get the lines of code data
      const linesData = card.getAttribute('data-lines');
      if (linesData) {
        // You could add additional functionality here, like showing a tooltip
        // or triggering a more detailed animation
        console.log(`Lines of code: ${linesData}`);
      }
    }
  });
} 