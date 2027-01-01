/**
 * =============================================================================
 * MD. RAKIB HASSAN DIPU - PORTFOLIO DATA CONFIGURATION
 * =============================================================================
 * You can easily modify your portfolio content right here in this file!
 * - To add a new project, simply add a new item to the `projects` array.
 * - To update your bio, social links, or skills, edit the respective objects below.
 * =============================================================================
 */

const portfolioData = {
  // ---------------------------------------------------------------------------
  // PERSONAL INFORMATION
  // ---------------------------------------------------------------------------
  personal: {
    name: "MD. Rakib Hassan Dipu",
    shortName: "Rakib Hassan Dipu",
    titles: [
      "IoT & Robotics Engineer",
      "Embedded Systems & Edge AI Specialist",
      "Hardware-Software Integration Developer",
      "Undergraduate Researcher"
    ],
    tagline: "Bridging physical hardware and intelligent algorithms to build real-world IoT, Robotics, and AI solutions.",
    bio: `I am an IoT and Robotics Engineering student at the University of Frontier Technology, Bangladesh (UFTB), passionate about developing intelligent embedded systems, Edge AI, Wi-Fi CSI spatial intelligence, and robust software architectures. Skilled in end-to-end hardware-software integration, RTOS scheduling, PCB design, and machine learning pipelines, I build impactful technologies that solve real-world problems.`,
    location: "Gazipur / Dhaka, Bangladesh",
    email: "rakibdipu007@gmail.com",
    phone: "+880 1734-738311",
    avatar: "assets/img/profile_rakib.png?v=2",
    resumeUrl: "assets/docs/Rakib_Hassan_Dipu_CV.pdf",
    availability: "Available for Research, Internships & Engineering Roles",
    statusBadge: "Open to Work & Research Collaboration"
  },

  // ---------------------------------------------------------------------------
  // SOCIAL LINKS & PROFILES
  // ---------------------------------------------------------------------------
  socials: {
    github: "https://github.com/rakibdipu",
    linkedin: "https://linkedin.com/in/rakibhassandipu",
    codeforces: "https://codeforces.com/profile/Hard_lolly",
    email: "mailto:rakibdipu007@gmail.com",
    whatsapp: "https://wa.me/8801734738311",
    phone: "tel:+8801734738311"
  },

  // ---------------------------------------------------------------------------
  // IMPACT & EXPERIENCE STATS (Counters)
  // ---------------------------------------------------------------------------
  stats: [
    { label: "Completed Projects", value: "18+", icon: "code" },
    { label: "Research Publications", value: "4", icon: "book-open" },
    { label: "NCTF Youth Members Led", value: "40K+", icon: "users" },
    { label: "Academic GPA (HSC & SSC)", value: "5.00", icon: "award" }
  ],

  // ---------------------------------------------------------------------------
  // EDUCATION
  // ---------------------------------------------------------------------------
  education: [
    {
      institution: "University of Frontier Technology, Bangladesh (UFTB)",
      degree: "B.Sc. in IoT and Robotics Engineering",
      period: "Level 4, Term 1 (Ongoing)",
      location: "Kaliakair, Gazipur, Bangladesh",
      description: "Focusing on embedded systems, robotics kinematic modeling, Edge AI, digital signal processing (DSP), RTOS, and intelligent sensor networks.",
      current: true
    },
    {
      institution: "MC College, Sylhet",
      degree: "Higher Secondary Certificate (HSC) — Science",
      period: "Passed",
      result: "GPA: 5.00 / 5.00",
      location: "Sylhet, Bangladesh",
      description: "Strong academic foundation in Higher Mathematics, Physics, Chemistry, and Information Technology."
    },
    {
      institution: "Sylhet Government Pilot High School",
      degree: "Secondary School Certificate (SSC) — Science",
      period: "Passed",
      result: "GPA: 5.00 / 5.00",
      location: "Sylhet, Bangladesh",
      description: "Excellence in Science and actively led the high school Scout team as Senior Patrol Leader."
    }
  ],

  // ---------------------------------------------------------------------------
  // TECHNICAL SKILLS
  // ---------------------------------------------------------------------------
  skillCategories: [
    {
      title: "Embedded Systems & IoT",
      icon: "cpu",
      skills: [
        { name: "ESP32 / ESP32-S3 / CAM", level: 95 },
        { name: "FreeRTOS & FSM Control", level: 90 },
        { name: "Wi-Fi CSI Sensing & DSP", level: 85 },
        { name: "Sensors & Actuators (I2C/SPI/UART)", level: 95 },
        { name: "GSM & MQTT Telemetry", level: 90 },
        { name: "Microcontrollers & Arduino", level: 95 }
      ]
    },
    {
      title: "AI, ML & Data Science",
      icon: "brain",
      skills: [
        { name: "Python & Scientific Stack", level: 92 },
        { name: "PyTorch & TensorFlow", level: 85 },
        { name: "Scikit-Learn & ML Algorithms", level: 90 },
        { name: "Hugging Face (BART/Transformers)", level: 88 },
        { name: "Faster-Whisper & Speech AI", level: 85 },
        { name: "Pandas, NumPy, Matplotlib", level: 92 }
      ]
    },
    {
      title: "Programming & Software",
      icon: "terminal",
      skills: [
        { name: "C++ (OOP 2.0 & Graph Theory)", level: 90 },
        { name: "Python", level: 92 },
        { name: "ROS (Robot Operating System)", level: 78 },
        { name: "SQL & Relational Databases", level: 88 },
        { name: "PHP & Web Backend", level: 80 },
        { name: "JavaScript & Modern HTML/CSS", level: 85 }
      ]
    },
    {
      title: "Hardware, PCB & CAD Design",
      icon: "zap",
      skills: [
        { name: "EasyEDA & PCB Layout", level: 88 },
        { name: "Altium Designer", level: 80 },
        { name: "SolidWorks (3D Robotics Modeling)", level: 82 },
        { name: "AutoCAD & Schematic Capture", level: 80 },
        { name: "Circuit Debugging & Multimeter/Oscilloscope", level: 90 }
      ]
    },
    {
      title: "Networking, Databases & Tools",
      icon: "layers",
      skills: [
        { name: "MySQL & SQLite3", level: 88 },
        { name: "FastAPI, Flask & REST APIs", level: 85 },
        { name: "Cisco Smart City Simulations", level: 82 },
        { name: "Git, GitHub & Version Control", level: 92 },
        { name: "VS Code & PlatformIO", level: 95 },
        { name: "Jupyter Notebooks", level: 90 }
      ]
    }
  ],

  // ---------------------------------------------------------------------------
  // PROJECTS SHOWCASE
  // ---------------------------------------------------------------------------
  projects: [
    {
      id: "wifi-csi-localization",
      title: "Wi-Fi CSI Device-Free Indoor Localization & Digital Twin",
      subtitle: "Camera-Free Spatial Intelligence & Tracking with ESP32-S3 & ML",
      category: "iot",
      tags: ["ESP32-S3", "Wi-Fi CSI", "Machine Learning", "DSP", "FastAPI", "WebSockets", "Kalman Filter"],
      featured: true,
      github: "https://github.com/rakibdipu/WiFi-CSI-Indoor-Localization-System",
      demo: "",
      imageGradient: "from-cyan-600 via-blue-700 to-indigo-900",
      icon: "radio",
      summary: "A 100% privacy-preserving spatial intelligence system using ESP32-S3 microcontrollers that 'sees' through standard Wi-Fi signals to track human presence, room zones, and (X,Y) coordinates.",
      fullDescription: `Traditional tracking relies on invasive cameras or cumbersome wearables. In this project, an end-to-end device-free spatial tracking system was engineered using ESP32-S3 Wi-Fi Channel State Information (CSI).
      
      Key Innovations:
      • RF Sensing: Extracted raw 56-subcarrier OFDM CSI matrices (amplitudes & phases) at ~100 Hz from standard 802.11n frames.
      • Digital Signal Processing (DSP): Phase sanitization (linear detrending for CFO/PDD removal), Hampel filtering for outlier rejection, and Butterworth bandpass filtering (0.3–8.0 Hz) to isolate micro-Doppler human gait perturbations.
      • AI Positioning: Trained Random Forest and Regression models for presence detection, room zone classification, and continuous coordinate regression.
      • Digital Twin Dashboard: Real-time 2D Canvas web interface powered by FastAPI & WebSockets, implementing a 2D Kalman Filter for smooth trajectory rendering and live subcarrier spectrum visualization.`,
      highlights: [
        "100% Privacy-Preserving (Zero cameras or microphones)",
        "Device-Free: No tags or smartphones needed on the subject",
        "Edge-Deployable on ultra low-cost ESP32-S3 hardware",
        "Sub-meter coordinate accuracy with Kalman Filter smoothing"
      ]
    },
    {
      id: "bridge-shm-digital-twin",
      title: "Bridge Structural Health Monitoring & Digital Twin",
      subtitle: "ESP32-S3 MPU9250 1024-Point FFT Edge Vibration Analyzer",
      category: "iot",
      tags: ["ESP32-S3", "MPU9250 MEMS", "1024-Point FFT", "FreeRTOS", "Digital Twin", "Structural Health"],
      featured: true,
      github: "https://github.com/rakibdipu/Bridge-SHM-DigitalTwin-Structural-Health-Monitoring-",
      demo: "",
      imageGradient: "from-amber-600 via-orange-700 to-red-900",
      icon: "activity",
      summary: "A low-cost IoT-enabled bridge structural health monitoring platform running on-device 1024-point FFT ambient vibration analysis and real-time 3D digital twin visualization.",
      fullDescription: `Deep learning and signal processing based structural health monitoring of bridges. Uses ESP32-S3 coupled with high-precision MPU9250 9-DOF MEMS sensors to continuously record ambient micro-vibrations, acceleration shifts, and structural stresses.
      
      Key Features:
      • Edge FFT Computation: Performs on-chip 1024-point Fast Fourier Transform (FFT) on acceleration streams to identify modal frequencies and resonance anomalies.
      • Early Warning Alerts: Detects natural frequency shifts that signal micro-cracks or structural fatigue before visible damage occurs.
      • Digital Twin Interface: Displays a live 3D visual twin of the bridge model with color-coded stress heatmaps.`,
      highlights: [
        "Real-time edge FFT frequency spectrum decomposition",
        "Continuous structural integrity monitoring under dynamic traffic loads",
        "Integrated multi-sensor telemetry with low latency warning triggers"
      ]
    },
    {
      id: "youtube-video-summarizer",
      title: "AI Video Summarizer & Multimodal Pipeline",
      subtitle: "Faster-Whisper (int8) + Hugging Face BART Transformer Full-Stack App",
      category: "ai",
      tags: ["Python", "Faster-Whisper", "BART-large-CNN", "PyTorch", "Flask", "yt-dlp", "NLP"],
      featured: true,
      github: "https://github.com/rakibdipu/YouTube-video-Summarizer-",
      demo: "",
      imageGradient: "from-purple-600 via-pink-700 to-red-800",
      icon: "video",
      summary: "Full-stack AI application that processes YouTube URLs and local video files, transcribing speech 4-5x faster with CTranslate2 int8 quantization and generating abstractive summaries with BART.",
      fullDescription: `A high-performance end-to-end video summarization pipeline that transforms hour-long video tutorials, lectures, and breakdowns into structured key takeaways in seconds.
      
      Architectural Highlights:
      • Faster-Whisper Upgrade: Switched to CTranslate2 engine with int8 quantization and multi-threaded CPU acceleration for 4–5x faster speech transcription.
      • Abstractive Summarization: Powered by Hugging Face BART (facebook/bart-large-cnn) with token-level chunking to maintain semantic context across long transcripts.
      • Timestamped Navigation: Generates clickable [mm:ss] timestamp transcripts for jumping straight to relevant video sections.
      • Caching & Web UI: MD5-based smart caching to avoid re-processing identical media and a dark-orange responsive web dashboard with live stage progress tracking.`,
      highlights: [
        "4-5x faster transcription via CTranslate2 int8 acceleration",
        "Deep abstractive summaries with token-level chunking",
        "Clickable timestamped key moments and instant MD5 cache retrieval"
      ]
    },
    {
      id: "travelbd-management-system",
      title: "TravelBD - Intelligent Travel & Dijkstra Routing System",
      subtitle: "C++ OOP 2.0 Dynamic Polymorphism & Graph Shortest Path Platform",
      category: "web",
      tags: ["C++ OOP", "Dijkstra Algorithm", "Graph Theory", "SQLite3", "REST API", "Dynamic SVG"],
      featured: true,
      github: "https://github.com/rakibdipu/Travel-Management-system",
      demo: "",
      imageGradient: "from-emerald-600 via-teal-700 to-cyan-900",
      icon: "map",
      summary: "A production-grade travel routing and booking platform combining C++ OOP 2.0, Dijkstra shortest-path algorithms across 21 Bangladesh districts, SQLite3 database, and interactive SVG mapping.",
      fullDescription: `An architectural overhaul of a 1st-year C++ OOP project, scaled into a full-featured travel management engine.
      
      Engineering Upgrades:
      • C++ OOP 2.0: Abstract base classes, runtime polymorphism, and Strategy Pattern for multi-channel payments (bKash, Nagad, Credit Cards, Travel Wallet).
      • Graph Theory Routing: Shortest highway path calculation across 21 Bangladesh districts using Dijkstra's algorithm with real-time waypoint reconstruction and fare estimators.
      • Persistent Storage: Full SQLite3 backend with a lightweight REST API and 2-way data file synchronization.
      • Modern Web SPA: Dynamic SVG route visualizer, 60-30-10 UI design framework, digital boarding passes with barcodes, and admin telemetry.`,
      highlights: [
        "Dijkstra shortest path calculation across 21 Bangladesh districts",
        "Polymorphic payment engine supporting bKash, Nagad & Cards",
        "Dynamic SVG Route Visualizer and instant digital barcode boarding pass"
      ]
    },
    {
      id: "panic-attack-asd-detection",
      title: "IoT-Driven Panic Attack Detection for Autism (ASD)",
      subtitle: "IEEE RAAICON 2025 International Conference Accepted Research",
      category: "iot",
      tags: ["ESP32-CAM", "Machine Learning", "IoT Sensors", "Healthcare", "GSM/MQTT", "IEEE RAAICON"],
      featured: true,
      github: "https://github.com/rakibdipu/IoT-Panic-Attack-Detection-ASD",
      demo: "https://ieeexplore.ieee.org/document/11502258",
      imageGradient: "from-rose-600 via-pink-700 to-purple-900",
      icon: "heart-pulse",
      summary: "An adaptive IoT & ML healthcare system designed to detect panic attack indicators and behavioral distress in individuals with Autism Spectrum Disorder (ASD), alerting caregivers instantly.",
      fullDescription: `Published and presented at the 2025 IEEE 4th International Conference on Robotics, Automation, AI, and IoT (RAAICON).
      
      System Architecture:
      • Real-time monitoring of physiological signals (HRV, Galvanic Skin Response) and behavioral cues using lightweight edge sensors and ESP32-CAM.
      • Embedded machine learning classifiers to predict panic onsets before escalating.
      • Instant caregiver notification via multi-protocol alert channels (GSM/SMS and MQTT) with automated ambient soothing stimuli (lighting & calming acoustics).`,
      highlights: [
        "Peer-reviewed IEEE international conference research",
        "Proactive distress detection using non-intrusive sensor fusion",
        "Redundant alert dispatch ensuring caregiver response within seconds"
      ]
    },
    {
      id: "rtos-railway-level-crossing",
      title: "RTOS-Based Intelligent Railway Level Crossing System",
      subtitle: "Taylor & Francis Accepted Research & ECCT 2026 Presentation",
      category: "iot",
      tags: ["ESP32-S3", "FreeRTOS", "FSM", "Sensors & Actuators", "Railway Automation"],
      featured: true,
      github: "https://github.com/rakibdipu/RTOS-Railway-Level-Crossing-Safety-System",
      demo: "",
      imageGradient: "from-blue-600 via-indigo-700 to-slate-900",
      icon: "git-commit",
      summary: "A high-reliability automated railway level crossing safety platform powered by ESP32-S3 FreeRTOS pre-emptive task scheduling and deterministic Finite State Machine (FSM) control.",
      fullDescription: `Accepted for publication in Taylor & Francis Books and selected for oral presentation at ECCT 2026.
      
      Technical Innovations:
      • FreeRTOS Multi-Tasking: Independent prioritized real-time tasks for train velocity sensing, obstacle detection, gate motor actuation, and audio-visual alarms.
      • Deterministic FSM Architecture: Eliminates race conditions and ensures fail-safe defaults during sensor or power anomalies.
      • Sub-millisecond response latency, drastically reducing human error at vulnerable railway crossings.`,
      highlights: [
        "Published in Taylor & Francis Books / ECCT 2026",
        "Deterministic FreeRTOS priority scheduling for zero-latency safety response",
        "Redundant ultrasonic & infrared train approach validation"
      ]
    },
    {
      id: "amazon-bangladesh-ims",
      title: "Amazon Bangladesh IMS (Inventory Management System)",
      subtitle: "Full-Stack Enterprise Inventory & Warehouse Controller",
      category: "web",
      tags: ["PHP", "MySQL", "JavaScript", "HTML5/CSS3", "CRUD", "LocalStorage Demo"],
      featured: false,
      github: "https://github.com/rakibdipu/amazon-bangladesh-ims-Inventory-Management-system-in-sql-with-php-and-html",
      demo: "",
      imageGradient: "from-orange-500 via-amber-600 to-yellow-800",
      icon: "box",
      summary: "A full-fledged inventory management system with role-based access control (Admin & Customer), multi-warehouse tracking, automated stock deduction, and a zero-server static demo.",
      fullDescription: `An enterprise inventory management solution featuring complete CRUD operations, supplier management, and automated stock reordering indicators.
      
      Highlights:
      • Role-Based Access: Separate portals and permissions for Administrators and Customers.
      • Full CRUD Suite: Customers, Suppliers, Warehouses, Categories, and Products.
      • Static Live Demo: Pure HTML/CSS/JS version with in-memory localStorage for instant browser evaluation without backend configuration.`,
      highlights: [
        "Real-time inventory deduction & low-stock warning triggers",
        "Role-based multi-tier authentication & management",
        "Interactive static browser demo via localStorage"
      ]
    },
    {
      id: "buyerbot-ai-assistant",
      title: "BuyerBot AI - E-Commerce Conversational Assistant",
      subtitle: "Glassmorphic Smart Shopping Chatbot in React & JS",
      category: "ai",
      tags: ["React", "JavaScript", "NLP", "Glassmorphism UI", "Frontend"],
      featured: false,
      github: "https://github.com/rakibdipu/BuyerHelpChatbot",
      demo: "",
      imageGradient: "from-teal-500 via-emerald-600 to-green-800",
      icon: "message-square",
      summary: "A sleek mock AI shopping assistant built with React featuring glowing glassmorphism UI, simulated web searches, and rapid FAQ handling for order tracking and returns.",
      fullDescription: `An interactive e-commerce support chatbot designed to resolve buyer inquiries, track shipments, navigate return policies, and surface shopping recommendations.
      
      Features:
      • Glassmorphism Dark UI: Animated gradient halos, custom glowing typing indicators, and chip suggestions.
      • Smart Response Engine: Keyword-matching intent engine with rich markdown responses.
      • Standalone Execution: Runs directly in the browser via CDN without build tools.`,
      highlights: [
        "Modern dark glassmorphic styling with smooth micro-interactions",
        "Keyword intent classifier with quick suggestion chips",
        "Zero-install client standalone dashboard"
      ]
    },
    {
      id: "nirmalnode-air-purifier",
      title: "NirmalNode - Industrial Smart Air Purification",
      subtitle: "Capstone Project: IoT Particulate Sensing & Automated Multi-Stage Filtration",
      category: "iot",
      tags: ["ESP32", "IoT Sensors", "AI Prediction", "Environmental Engineering", "Hardware"],
      featured: false,
      github: "https://github.com/rakibdipu/NirmalNode",
      demo: "",
      imageGradient: "from-emerald-600 via-green-700 to-teal-900",
      icon: "wind",
      summary: "A localized smart air purification and telemetry system combining multi-parameter IoT sensing, air quality forecasting, and automated multi-stage filter actuation for industrial workers.",
      fullDescription: `NirmalNode addresses hazardous airborne particulates in industrial manufacturing zones of Bangladesh.
      
      System Highlights:
      • Multi-Sensor Array: Continuous tracking of PM2.5, PM10, VOCs, CO2, temperature, and humidity.
      • Automated Actuation: Dynamically adjusts HEPA and carbon filtration fan speeds based on real-time pollution severity.
      • Cloud Telemetry: Reports environmental health metrics to safety supervisors for OSHA compliance.`,
      highlights: [
        "Multi-stage automated particulate filtration",
        "Predictive air quality indexing using edge sensor data",
        "Safeguards industrial worker respiratory health"
      ]
    },
    {
      id: "smartspiro-spirometry",
      title: "SmartSpiro - AI & IoT Intelligent Spirometer",
      subtitle: "ImpactX 2026 Finalist Award-Winning Telehealth Solution",
      category: "ai",
      tags: ["Machine Learning", "IoT Healthcare", "Differential Pressure", "Telehealth", "ImpactX"],
      featured: false,
      github: "https://github.com/rakibdipu/spirometer_Github",
      demo: "",
      imageGradient: "from-cyan-500 via-teal-600 to-blue-800",
      icon: "activity",
      summary: "A low-cost, portable smart spirometry system that assists in early respiratory risk screening and lung capacity analysis using lightweight machine learning algorithms.",
      fullDescription: `Awarded Finalist at ImpactX 2026. SmartSpiro provides affordable pulmonary function testing (FVC, FEV1) for rural healthcare clinics and vulnerable populations.
      
      Key Features:
      • High-precision flow measurement using differential pressure sensors and calibration curves.
      • Machine learning screening model categorizing obstructive vs. restrictive respiratory patterns.
      • Bluetooth & Wi-Fi transmission to mobile health dashboards for remote doctor consultations.`,
      highlights: [
        "ImpactX 2026 Finalist Award recipient",
        "Substantial cost reduction compared to clinical spirometers",
        "Lightweight on-device pulmonary pattern classification"
      ]
    },
    {
      id: "agrobot-smart-farming",
      title: "AgroBot - Autonomous Agricultural Robotics",
      subtitle: "IoT-Enabled Smart Farming & Crop Health Monitoring Platform",
      category: "robotics",
      tags: ["ROS", "Robotics", "IoT Sensors", "Motor Actuators", "Automation"],
      featured: false,
      github: "https://github.com/rakibdipu/AgroBot-Autonomous-Agricultural-Robotics",
      demo: "",
      imageGradient: "from-lime-600 via-green-700 to-emerald-900",
      icon: "bot",
      summary: "An intelligent autonomous rover platform engineered for precision agriculture, soil moisture telemetry, localized fertilizer dispensing, and crop health inspection.",
      fullDescription: `AgroBot navigates crop rows autonomously to optimize agricultural yield and minimize chemical runoff.
      
      Highlights:
      • Multi-point soil NPK and moisture sensing.
      • Obstacle avoidance and waypoint navigation using ultrasonic arrays and differential drive.
      • Solar-assisted power management system for prolonged outdoor operational cycles.`,
      highlights: [
        "Autonomous crop-row navigation and obstacle avoidance",
        "Real-time soil condition mapping and telemetry",
        "Precision spot-irrigation reducing water consumption"
      ]
    },
    {
      id: "hybrid-emergency-sos",
      title: "Hybrid IoT Emergency SOS Alert System",
      subtitle: "Dual-Channel GSM + MQTT Critical Telemetry System",
      category: "iot",
      tags: ["ESP32", "SIM800L GSM", "MQTT Protocol", "GPS Geolocation", "IoT Security"],
      featured: false,
      github: "https://github.com/rakibdipu",
      demo: "",
      imageGradient: "from-red-600 via-rose-700 to-pink-900",
      icon: "shield-alert",
      summary: "A mission-critical personal safety device with hybrid communication channels (MQTT over Wi-Fi with automatic fallback to GSM/SMS and GPS coordinates).",
      fullDescription: `Engineered to ensure zero alert failure during personal or medical emergencies.
      
      Technical Details:
      • Dual-Layer Network Fallback: Automatically routes emergency payloads via low-latency MQTT over Wi-Fi, switching instantly to cellular GSM/SMS if internet connectivity is interrupted.
      • Integrated GPS module providing precise live latitude/longitude coordinates to emergency contacts and authorities.
      • Ultra-low power sleep states extending battery life for months of standby.`,
      highlights: [
        "Fail-safe dual-channel telemetry (MQTT + GSM/SMS fallback)",
        "Instant GPS coordinate dispatch with Google Maps link",
        "Optimized deep sleep power architecture"
      ]
    },
    {
      id: "opportunity-pro-ai-suite",
      title: "Opportunity Pro — Global AI Scholarship & RA Portal",
      subtitle: "3-in-1 Gemini AI Suite for Internships, RA Positions & Funded PhDs",
      category: "ai",
      tags: ["Python", "Gemini AI", "Automation", "Flask", "Streamlit", "Web Scraping"],
      featured: false,
      github: "https://github.com/rakibdipu/Opportunity-Pro",
      demo: "",
      imageGradient: "from-violet-600 via-purple-700 to-indigo-900",
      icon: "sparkles",
      summary: "A global portal that aggregates upcoming Internships, Research Assistant (RA) positions, and fully funded Masters & PhD scholarships, powered by a 3-in-1 Gemini AI suite for automated matching and application support.",
      fullDescription: `Opportunity Pro helps students and researchers worldwide discover and apply for fully funded academic and career opportunities.\n      \n      Key Features:\n      • Automated Aggregation: Scrapes and curates live internship, RA, and scholarship postings from global universities and research institutions.\n      • 3-in-1 Gemini AI Suite: (1) AI Opportunity Matcher — ranks listings by profile fit, (2) Cover Letter Generator — produces tailored application letters, (3) SOP Reviewer — provides detailed feedback on research statements.\n      • Clean Web Interface: Intuitive filtering by field, country, deadline, and funding type.`,
      highlights: [
        "Automated global opportunity discovery and curation",
        "AI-powered application letter and SOP generation via Gemini",
        "Profile-based opportunity ranking and matching engine"
      ]
    },
    {
      id: "scholarship-tracker-pro",
      title: "Scholarship Tracker Pro",
      subtitle: "Global Academic Funding & Opportunity Discovery Platform",
      category: "web",
      tags: ["JavaScript", "Web App", "Scholarship", "Database", "Tracker"],
      featured: false,
      github: "https://github.com/rakibdipu/scholarship-tracker-pro",
      demo: "",
      imageGradient: "from-sky-500 via-blue-600 to-indigo-800",
      icon: "graduation-cap",
      summary: "A comprehensive scholarship and academic funding tracker that helps students discover, bookmark, and monitor global scholarship deadlines, eligibility, and application stages.",
      fullDescription: `Scholarship Tracker Pro is a purpose-built tool for students navigating the complex landscape of international academic funding.\n      \n      Features:\n      • Curated Database: Tracks hundreds of global scholarships with fields for country, degree level, funding type, and deadline.\n      • Application Pipeline: Personal Kanban-style tracker (Discovered → Applying → Submitted → Result) for each scholarship.\n      • Deadline Reminders: Automatic date-based alerts to prevent missing critical application windows.\n      • Filter & Search: Multi-faceted filtering by country, subject area, degree, and funding amount.`,
      highlights: [
        "Curated global scholarship and funding database",
        "Kanban-style personal application pipeline tracker",
        "Deadline alerts and eligibility matching"
      ]
    },
    {
      id: "ml-engineering-skills",
      title: "ML Engineering Skills & Agent Extensions",
      subtitle: "Production AI Agent Skills for TimesFM, Tabular SCARF & Airflow AI",
      category: "ai",
      tags: ["TimesFM", "PyTorch SCARF", "Airflow AI", "XGBoost", "MLOps", "Agent Skills"],
      featured: true,
      github: "https://github.com/rakibdipu/ml-engineering-skills",
      demo: "",
      imageGradient: "from-indigo-600 via-blue-700 to-cyan-800",
      icon: "brain",
      summary: "Curated, production-hardened AI Agent skills, runbooks, and runnable reference pipelines for Google TimesFM forecasting, SCARF tabular contrastive learning, and Apache Airflow AI orchestration.",
      fullDescription: `A production-ready suite of AI Agent skills and reference pipelines bridging state-of-the-art ML research into practical engineering workflows.\n      \n      Key Enhancements & Modules:\n      • Google TimesFM Forecasting: Dynamic Hugging Face checkpoint loading, multi-series DataFrame forecasting with quantile intervals, covariate integration, and BigQuery ML (AI.FORECAST) workflows.\n      • Tabular SCARF (Contrastive Learning): Fixed package namespaces, mixed numerical-categorical preprocessing (StandardScaler + OrdinalEncoder), and downstream transfer learning pipelines feeding frozen encoder embeddings into XGBoost.\n      • Apache Airflow AI Orchestration: Migrated deprecated airflow-ai-sdk patterns to the official apache-airflow-providers-common-ai standard with deterministic semantic branching (@task.llm_branch), parallel RAG embedding ingestion (@task.embed), and production guardrails.`,
      highlights: [
        "Zero-shot & fine-tuned forecasting with Google TimesFM",
        "Self-supervised tabular contrastive learning (SCARF) + XGBoost pipeline",
        "Official Apache Airflow common-ai TaskFlow decorators & RAG DAGs"
      ]
    }
  ],

  // ---------------------------------------------------------------------------
  // RESEARCH PUBLICATIONS
  // ---------------------------------------------------------------------------
  publications: [
    {
      title: "Lightweight IoT-Driven Panic Attack Detection and Caregiver Alert System for Autism Spectrum Disorder",
      conference: "2025 IEEE 4th International Conference on Robotics, Automation, Artificial Intelligence, and Internet-of-Things (RAAICON)",
      venue: "Military Institute of Science and Technology (MIST), Dhaka, Bangladesh",
      date: "2025",
      authors: "MD Rakib Hassan Dipu, et al.",
      status: "Published on IEEE Xplore",
      publisher: "IEEE Xplore",
      url: "https://ieeexplore.ieee.org/document/11502258",
      abstract: "Autism Spectrum Disorder (ASD) individuals frequently experience sudden sensory overloads resulting in acute panic episodes. This paper proposes a lightweight, non-invasive IoT wearable and edge computing framework that monitors physiological micro-variations and behavioral anomalies. By deploying optimized machine learning models on microcontrollers, the system detects panic triggers in real-time and transmits multi-channel emergency alerts to caregivers while activating calming ambient stimuli.",
      bibtex: `@inproceedings{dipu2025panic,
  author = {Dipu, MD Rakib Hassan and others},
  title = {Lightweight IoT-Driven Panic Attack Detection and Caregiver Alert System for Autism Spectrum Disorder},
  booktitle = {2025 IEEE 4th International Conference on Robotics, Automation, Artificial Intelligence, and Internet-of-Things (RAAICON)},
  year = {2025},
  url = {https://ieeexplore.ieee.org/document/11502258},
  address = {Dhaka, Bangladesh},
  publisher = {IEEE}
}`
    },
    {
      title: "IoT and AI-Based Air Quality Monitoring, Prediction, and Localized Purification Systems in Developing Countries: A Review (2018–2026)",
      conference: "Journal of Computer Science and Technological Enquiry (JCSTE), Volume 2, Issue 2",
      venue: "Noesis Publishing (JCSTE)",
      date: "2026",
      authors: "MD Rakib Hassan Dipu, Aar Raisatunnesa Hridika (Supervisor: Md. Ashiqussalehin)",
      status: "Published Review Paper",
      publisher: "JCSTE",
      url: "https://journals.noesispub.com/index.php/jcste/article/view/172",
      abstract: "A comprehensive review examining IoT sensor networks, AI/ML-driven AQI forecasting, and localized air purification systems tailored for developing countries (2018–2026). Synthesizes low-cost hardware nodes, predictive analytics, calibration strategies, and automated micro-level filtration frameworks.",
      bibtex: `@article{dipu2026jcste_aqi,
  author  = {Dipu, MD Rakib Hassan and Hridika, Aar Raisatunnesa},
  title   = {IoT and AI-Based Air Quality Monitoring, Prediction, and Localized Purification Systems in Developing Countries: A Review (2018--2026)},
  journal = {Journal of Computer Science and Technological Enquiry (JCSTE)},
  volume  = {2},
  number  = {2},
  year    = {2026},
  url     = {https://journals.noesispub.com/index.php/jcste/article/view/172}
}`
    },
    {
      title: "RTOS-Based Intelligent Railway Level Crossing System Using ESP32-S3",
      conference: "International Conference on Electrical, Computer and Communication Technology (ECCT 2026)",
      venue: "Taylor & Francis Books",
      date: "2026",
      authors: "MD Rakib Hassan Dipu, Saurav Chandra Das",
      status: "Accepted for Publication",
      publisher: "Taylor & Francis",
      abstract: "Unmanned and manual railway level crossings are responsible for severe accidents worldwide. This study presents a deterministic, multi-tasking embedded control architecture using FreeRTOS on the dual-core ESP32-S3. By decoupling sensor acquisition, obstacle verification, gate motor actuation, and wireless signaling into dedicated prioritized RTOS tasks guided by a Finite State Machine (FSM), the system eliminates race conditions and ensures zero-latency safety response under noisy operational environments.",
      bibtex: `@article{dipu2026railway,
  author = {Dipu, MD Rakib Hassan and Das, Saurav Chandra},
  title = {RTOS-Based Intelligent Railway Level Crossing System Using ESP32-S3},
  journal = {Taylor & Francis Books / ECCT 2026},
  year = {2026}
}`
    },
    {
      title: "Design and Implementation of a Hybrid IoT-Based Emergency SOS Alert System Using GSM and MQTT Communication",
      conference: "Submitted for Peer-Reviewed Publication",
      venue: "International Engineering Journal",
      date: "2026",
      authors: "MD Rakib Hassan Dipu, et al.",
      status: "Submitted & Under Review",
      publisher: "Academic Press",
      abstract: "Critical IoT alert systems often fail due to intermittent Wi-Fi connectivity or network blind spots. This paper details the architecture of a fault-tolerant hybrid alert device utilizing ESP32 microcontrollers, SIM800L cellular modules, and MQTT broker synchronization. A dynamic heartbeat monitor detects socket timeouts and automatically fails over to GSM SMS and voice telemetry with embedded GPS coordinates.",
      bibtex: `@article{dipu2026sos,
  author = {Dipu, MD Rakib Hassan and others},
  title = {Design and Implementation of a Hybrid IoT-Based Emergency SOS Alert System Using GSM and MQTT Communication},
  year = {2026},
  note = {Submitted for publication}
}`
    }
  ],

  // ---------------------------------------------------------------------------
  // VOLUNTEERING & LEADERSHIP
  // ---------------------------------------------------------------------------
  volunteering: [
    {
      role: "Joint General Secretary",
      organization: "National Children Task Force (NCTF)",
      period: "Jan 2021 – Dec 2022 (2 Years)",
      category: "Child Rights & National Advocacy",
      description: "Led strategic operations to empower children and monitor child rights implementation across Bangladesh. Coordinated a nationwide network of 40,000+ young members, spearheaded advocacy campaigns against child marriage and violence, and facilitated high-level policy dialogues with government bodies and international NGOs including Save the Children.",
      impact: "40,000+ youth members organized across 64 districts; elevated youth voice in national policy dialogues."
    },
    {
      role: "President / Organizing Secretary",
      organization: "BADHAN (Voluntary Blood Donors' Organization) — UFTB Unit",
      period: "Feb 2026 – Present",
      category: "Humanitarian & Healthcare Services",
      description: "Leading the UFTB Unit of BADHAN, a renowned non-political, secular voluntary blood donors' movement in Bangladesh founded at Dhaka University. Directing donor motivation drives, free blood group identification camps, and emergency blood supply logistics to ensure no patient suffers due to blood scarcity.",
      impact: "Organized voluntary blood camps and contributed to BADHAN's nationwide network spanning 55 districts and 1.12M+ life-saving blood donations."
    },
    {
      role: "Deputy Organizing Secretary & Techathon Coordinator",
      organization: "UFTB Robotics Club",
      period: "Dec 2025 – Present",
      category: "Robotics, Innovation & Event Leadership",
      description: "Coordinating technical competitions, workshops, and robotics festivals including the flagship national event ROBOFUSION 1.0 (BDT 150K+ prize pool across LFR, Robo Soccer, Boat Racing, Project Showcase & Techathon). Supervised Techathon challenges and sponsorship acquisition.",
      impact: "Spearheaded national robotics competition segments, bridging academic theory with hands-on hardware innovation."
    },
    {
      role: "Former Senior Patrol Leader",
      organization: "Sylhet Government Pilot High School Scout Team",
      period: "High School Leadership",
      category: "Youth Leadership & Scouting",
      description: "Led scout patrols in drills, community relief drives, camping expeditions, and discipline training. Built lifelong habits of leadership, emergency preparedness, and teamwork.",
      impact: "Mentored 50+ junior scouts and coordinated school and regional community events."
    }
  ],

  // ---------------------------------------------------------------------------
  // AWARDS & HONORS
  // ---------------------------------------------------------------------------
  awards: [
    {
      title: "Finalist — ImpactX 2026",
      issuer: "ImpactX Innovation Challenge",
      date: "2026",
      description: "Recognized as a Finalist for SmartSpiro, an AI and IoT-enabled intelligent spirometry device designed for early respiratory risk screening and accessible telehealth."
    },
    {
      title: "1st Runner-Up — Hult Prize Campus Competition 2025",
      issuer: "Hult Prize Foundation",
      date: "2025",
      description: "Awarded 1st Runner-Up for designing sustainable, tech-driven social enterprise solutions addressing UN Sustainable Development Goals (SDGs)."
    },
    {
      title: "21st Century Employability Skilling Program (Intermediate)",
      issuer: "Wadhwani Foundation",
      date: "2025",
      description: "Certified in advanced professional competencies, problem-solving, team dynamics, and agile project execution."
    },
    {
      title: "PCB Designing Workshop & Contest",
      issuer: "IEEE Robotics & Automation Society (RAS) – IUT Student Branch",
      date: "Oct 2025",
      description: "Hands-on training in schematic design, high-frequency trace routing, design rule checks (DRC), and manufacturing preparation in EasyEDA and Altium Designer."
    },
    {
      title: "SolidWorks Basics for Robotics (3D CAD Design)",
      issuer: "UFTB Robotics Club",
      date: "Oct 2025",
      description: "Certified in 3D mechanical modeling, chassis design, robotic assembly, and kinematic simulation."
    },
    {
      title: "National Human Rights Defenders Network Certification",
      issuer: "National Human Rights Commission (NHRC) Bangladesh & UNDP",
      date: "2026",
      description: "Completed orientation on human rights monitoring, ethical advocacy, and youth leadership in social protection."
    },
    {
      title: "Qualitative Research in Public Health Certification",
      issuer: "Bangladesh Institute of Inclusive Higher Research (BIIHR)",
      date: "April 2026",
      description: "Trained in qualitative research methodologies, empirical study design, and data-driven public health analysis."
    }
  ]
};

// Export to window so it's directly accessible by all frontend scripts
window.portfolioData = portfolioData;
