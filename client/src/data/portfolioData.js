export const portfolioData = {
  personal: {
    name: "Yash Verma",
    role: "Full Stack MERN Developer",
    location: "New Delhi, India",
    phone: "+91 7065599641",
    email: "tyv912005@gmail.com",
    github: "https://github.com/theyashvermaa",
    linkedin: "https://linkedin.com/in/theyashvermaa",
    leetcode: "https://leetcode.com/u/theyashvermaa",
    tagline: "Computer Science Undergraduate | Full Stack Engineer | AI Integration & System Design",
    rolesList: [
      "Full Stack Engineer",
      "Backend & REST API Engineer",
      "AI-Powered App Developer",
      "Problem Solver (500+ LeetCode)"
    ],
    summary: "Computer Science undergraduate who has Architected and Shipped Full-Stack Web Applications using the MERN Stack and Next.js. Led end-to-end development cycles including System Design, REST API Engineering, AI Integration, and real-time feature delivery. Backed by 500+ solved LeetCode Problems, Two Hackathon Deployments, and a solid foundation in Data Structures, Algorithms, and Software Engineering."
  },

  stats: [
    { label: "LeetCode Solved", value: "500+", subtext: "80%+ Acceptance Rate" },
    { label: "Hackathons Deployed", value: "2", subtext: "Buildathon 1.0 & HackIndia" },
    { label: "Full-Stack Apps", value: "3+", subtext: "Shipped & Production Ready" },
    { label: "B.Tech CGPA", value: "7.9/10", subtext: "CSE (IoT Specialization)" }
  ],

  skillsCategory: [
    {
      category: "Frontend Engineering",
      skills: [
        { name: "React.js", tag: "Core Stack", desc: "Component architecture, Custom Hooks & Context API" },
        { name: "Next.js", tag: "Production", desc: "Server-side rendering, App Router & SSR Optimization" },
        { name: "JavaScript (ES6+)", tag: "Expert", desc: "Async/Await, Promises, Closures & Event Loop" },
        { name: "TypeScript", tag: "Proficient", desc: "Type-safe interfaces, generics & API contracts" },
        { name: "Tailwind CSS", tag: "Advanced", desc: "Responsive glassmorphism, flexbox & custom animations" },
        { name: "HTML5 & CSS3", tag: "Mastery", desc: "Semantic markup, accessibility & responsive layouts" }
      ]
    },
    {
      category: "Backend & API Engineering",
      skills: [
        { name: "Node.js", tag: "Core Stack", desc: "Event-driven runtime & asynchronous non-blocking I/O" },
        { name: "Express.js", tag: "Core Stack", desc: "MVC REST APIs, middleware pipelines & error handling" },
        { name: "RESTful API Engineering", tag: "Production", desc: "Clean CRUD routing, validation & response standards" },
        { name: "JWT & Bcrypt Security", tag: "Security", desc: "Stateless auth, password hashing & route protection" },
        { name: "Socket.io", tag: "Real-time", desc: "Bidirectional WebSocket messaging & event rooms" },
        { name: "Middleware & Rate Limiting", tag: "Production", desc: "Helmet security, CORS, compression & express-rate-limit" }
      ]
    },
    {
      category: "Databases & Storage",
      skills: [
        { name: "MongoDB", tag: "Core Stack", desc: "NoSQL document store, indexing & query pipelines" },
        { name: "Mongoose ODM", tag: "Core Stack", desc: "Schema validation, middleware hooks & virtuals" },
        { name: "Geospatial 2dsphere", tag: "Advanced", desc: "Proximity listing queries ($near) & spatial indexing" },
        { name: "Cloudinary Pipeline", tag: "Production", desc: "Server-side photo buffer streaming & cloud storage" },
        { name: "Database Indexing", tag: "Performance", desc: "Compound indexes & query execution optimization" },
        { name: "Data Aggregation", tag: "Analytics", desc: "Pipeline aggregation, match & group stages" }
      ]
    },
    {
      category: "AI & Integrations",
      skills: [
        { name: "OpenAI GPT-4", tag: "AI Integrated", desc: "Real-time itinerary generation & structured prompts" },
        { name: "Google Gemini AI", tag: "AI Integrated", desc: "12-D lifestyle compatibility score calculation" },
        { name: "Google Maps & Leaflet", tag: "Geocoding", desc: "Pin-drop map selection & interactive markers" },
        { name: "SHA-256 Hashing", tag: "Cryptography", desc: "Tamper detection & cryptographic certificate verification" },
        { name: "QR Code Generation", tag: "Verification", desc: "Dynamic QR verification for digital credentials" },
        { name: "Buffer Streaming", tag: "File I/O", desc: "In-memory file streaming & multipart uploads" }
      ]
    },
    {
      category: "Languages & Core CS",
      skills: [
        { name: "C++ (DSA)", tag: "500+ Solved", desc: "Advanced DSA, pointers, dynamic programming & graphs" },
        { name: "Data Structures & Algorithms", tag: "Core CS", desc: "Trees, graphs, recursion, sliding window & greedy" },
        { name: "Object-Oriented Programming (OOP)", tag: "Fundamentals", desc: "Design patterns, inheritance & encapsulation" },
        { name: "Database Management Systems (DBMS)", tag: "Fundamentals", desc: "Relational schema, SQL, normalization & ACID" },
        { name: "Operating Systems", tag: "Fundamentals", desc: "Process scheduling, thread concurrency & memory" },
        { name: "Computer Networks", tag: "Fundamentals", desc: "TCP/IP protocol suite, HTTP/HTTPS & sockets" }
      ]
    },
    {
      category: "Tools & DevOps",
      skills: [
        { name: "Git & GitHub", tag: "Daily Workflow", desc: "Branch strategy, commit discipline & PR workflows" },
        { name: "Postman & API Specs", tag: "Developer Tools", desc: "API endpoint testing, specs & environment variables" },
        { name: "Vercel Deployment", tag: "Hosting", desc: "Automated frontend CI/CD & global CDN delivery" },
        { name: "Render Hosting", tag: "Cloud API", desc: "Production Node.js service hosting & SSL config" },
        { name: "VS Code & Terminal", tag: "IDE Setup", desc: "Extensions, shell automation & debugging" },
        { name: "Software Engineering", tag: "Methodology", desc: "SDLC principles, Agile development & clean code" }
      ]
    }
  ],

  projects: [
    {
      id: "flatsync",
      title: "FlatSync",
      category: "Full Stack / AI",
      tagline: "Full-Stack AI-Powered Flatmate-Finder Platform with 12-D Lifestyle Matching Engine & Real-Time Chat",
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Gemini AI", "Google Maps API", "Leaflet.js", "Cloudinary", "Socket.io"],
      metrics: ["16+ REST Endpoints", "12-D Compatibility Engine", "Zero Downtime Fallback"],
      githubUrl: "https://github.com/theyashvermaa/flatsync",
      liveUrl: "https://flatsync-project.vercel.app",
      featured: true,
      highlights: [
        "Architected a Full-Stack AI-Powered Flatmate-Finder Platform built on the MERN stack supporting two distinct user flows - flat-owners seeking compatible flatmates and flat-seekers discovering shared accommodations - with mode-based conditional UI rendering and personalized onboarding forms per user type.",
        "Formulated a Gemini AI-Powered 12-Dimension Lifestyle Compatibility Engine producing structured JSON compatibility scores, AI-synthesized match summaries, and deal-breaker flags across parameters including budget, sleep schedule, dietary preferences, and social habits; implemented deterministic fallback logic ensuring zero application downtime.",
        "Designed 16+ RESTful API endpoints with Mongoose schemas featuring 2dsphere geospatial indexing and $near queries for proximity-based listing discovery; integrated Leaflet.js with Nominatim geocoding API enabling interactive pin-drop location selection and real-time map rendering of filtered listings.",
        "Implemented Socket.io bidirectional real-time messaging between matched users, devised a Cloudinary multi-photo upload pipeline with server-side buffer streaming for flat listing photos, and applied Context API for centralized state management across mode-aware React frontend components."
      ]
    },
    {
      id: "tourcraft",
      title: "TourCraft",
      category: "Full Stack / AI",
      tagline: "AI-Powered Travel Itinerary Platform with OpenAI GPT-4 Integration & Framer Motion UI",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "OpenAI GPT-4", "JWT"],
      metrics: ["35% Bounce Rate Reduction", "95% Attack Reduction", "200+ Active Users"],
      githubUrl: "https://github.com/theyashvermaa/tourcraft",
      liveUrl: "https://tourcraft.netlify.app/",
      featured: true,
      highlights: [
        "Developed an AI-Powered Travel Itinerary Platform integrating OpenAI GPT-4 for real-time destination data retrieval, enabling personalized trip planning and reducing manual research time significantly.",
        "Engineered JWT-based Authentication for 200+ users, cutting unauthorized access incidents by 95%; designed 10+ RESTful APIs with modular middleware, improving system scalability by 30%.",
        "Optimized MongoDB schemas with compound indexing; crafted a responsive Framer Motion UI, achieving a 35% reduction in bounce rate and directly improving user session duration."
      ]
    },
    {
      id: "certichain",
      title: "CertiChain",
      category: "Security / Full Stack",
      tagline: "Full-Stack Verifiable Digital Certificate Issuance & SHA-256 Tamper Detection Platform",
      techStack: ["Node.js", "Express.js", "MongoDB", "SHA-256", "QR Code", "JWT", "Bcrypt"],
      metrics: ["500+ Certificates Issued", "< 2s Tamper Verification", "100% Revocation Enforcement"],
      githubUrl: "https://github.com/theyashvermaa/certichain",
      liveUrl: "https://certi-chain-project.vercel.app",
      featured: true,
      highlights: [
        "Launched a Full-Stack Certificate Issuance Platform using Node.js, Express.js, and MongoDB enabling admins to generate and issue 500+ Verifiable Digital Certificates across 5 customizable templates, cutting manual certificate creation time by 70% over traditional document-based workflows.",
        "Constructed SHA-256 Cryptographic Hashing with real-time tamper detection across 100% of issued certificates, reducing fraudulent certificate verification time from days to under 2 seconds via QR scan or ID lookup achieving zero false-positive valid results on tampered inputs.",
        "Established a 4-Layer Security Architecture including bcrypt password hashing, JWT-based stateless authentication, admin-only route middleware, and a certificate revocation system across 6 REST APIs endpoints to eliminate unauthorized access vectors.",
        "Achieved a 95% reduction in unauthorized access attempts and ensured 100% of revoked certificates are rejected at verification regardless of hash validity, validating the end-to-end integrity of the security pipeline."
      ]
    }
  ],

  experience: [
    {
      role: "Hackathon Developer & Team Lead",
      organization: "Buildathon 1.0 & HackIndia Spark 4",
      period: "2026",
      type: "Hackathon",
      description: "Scoped, architected, and built end-to-end functional software prototypes within intense 24-48 hour hackathon constraints.",
      bullets: [
        "Delivered full-stack web application prototypes featuring AI integrations, REST APIs, and database persistence under time-sensitive deadlines.",
        "Presented live software demonstrations to technical judges and industry mentors."
      ]
    },
    {
      role: "Code-a-thon Programming Competition",
      organization: "Voyagers Coding Club (KCCITM)",
      period: "2026",
      type: "Activity",
      description: "Competed in Code Farming Code-a-thon by Voyagers Coding Club at KCCITM focusing on competitive programming.",
      bullets: [
        "Executed time-bound algorithmic solutions covering arrays, graphs, trees, dynamic programming, and recursion.",
        "Collaborated with peer developers in Data Structures and C++ time-bound competitive coding execution."
      ]
    }
  ],

  education: {
    institution: "KCC Institute of Technology and Management",
    location: "Greater Noida, India",
    degree: "B.Tech in Computer Science Engineering (IoT Specialization)",
    period: "Aug 2023 – May 2027",
    cgpa: "7.9 / 10"
  },

  achievements: [
    {
      title: "500+ LeetCode DSA Problems Solved",
      category: "Coding & Problem Solving",
      badge: "LeetCode",
      link: "https://leetcode.com/u/theyashvermaa",
      description: "Solved 500+ Data Structures and Algorithms problems on LeetCode with an 80%+ acceptance rate across Arrays, Strings, Trees, Graphs, Recursion, and Dynamic Programming."
    },
    {
      title: "C++ DSA Supreme 2.0 Completion",
      category: "Certification",
      badge: "Love Babbar",
      description: "Completed C++ DSA Supreme 2.0 Batch by Love Babbar, an industry-recognized program covering advanced DSA topics and introductory system design principles."
    },
    {
      title: "Buildathon 1.0 & HackIndia Spark 4",
      category: "Hackathons",
      badge: "Hackathon Finalist",
      description: "Delivered functional software prototypes scoped, implemented, and presented end-to-end within strict 24–48 hour sprint constraints."
    },
    {
      title: "Code Farming Code-a-thon",
      category: "Competitive Coding",
      badge: "KCCITM Voyagers",
      description: "Competed in time-bound algorithmic problem solving hosted by Voyagers Coding Club at KCCITM."
    }
  ]
};
