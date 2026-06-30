export const profile = {
  name: "Aditya Ranjan",
  shortName: "AR",
  title: "Full-Stack Developer & AI Engineer",
  email: "adityaranjan2611@gmail.com",
  phone: "8700735476",
  location: "Vadodara, Gujarat",
  resumeUrl: "https://drive.google.com/file/d/1MhnMSgcDdokM3qbrFDXMvWKMt70dfn5l/view?usp=sharing",

  socials: {
    github: "https://github.com/adityashrivastava08",
    linkedin: "https://linkedin.com/in/adityaranjan80",
    leetcode: "https://leetcode.com/u/AdityaShrivastava08/",
  },

  about: {
    paragraphs: [
      "I am a Computer Science and Engineering student at Parul University (2023–2027) with a dedicated focus on Artificial Intelligence, Cloud Services, and Full-Stack Software Engineering.",
      "My development experience includes architecting scalable notes managers, configuring AI interviewer personas, and building practice hubs integrated with code evaluation pipelines. I am skilled in Java, Data Structures and Algorithms, and modern web application frameworks.",
      "Passionate about contributing to scalable software systems and building intelligent developer tools, I am eager to apply my technical design skills to challenging corporate environments."
    ],
    stats: {
      number: "4+",
      label: "Technical Projects",
      desc: "Covering AI Interview engines, student organizers, and UI clone frameworks"
    }
  },

  experience: [
    {
      year: "2023 - 2027",
      role: "B.Tech in Computer Science & Engineering",
      company: "Parul University, Vadodara, Gujarat",
      bullets: [
        "Focused study on Data Structures and Algorithms, Object-Oriented Programming, and System Design.",
        "Maintained consistent academic record with hands-on coding labs in Java, Python, and C.",
        "Completed 'Design and Analysis of Algorithms' certification from Code Tantra."
      ]
    },
    {
      year: "2021 - 2023",
      role: "Higher Secondary Education (PCM)",
      company: "Bihar School Examination Board, Bihar",
      bullets: [
        "Completed foundational secondary courses in Physics, Chemistry, and Mathematics (PCM).",
        "Developed early logical problem-solving and algorithmic thinking foundations."
      ]
    },
    {
      year: "2020 - 2021",
      role: "Secondary Education",
      company: "Bihar School Examination Board, Bihar",
      bullets: [
        "Completed secondary education with a strong academic foundation in Mathematics, Science, and Language studies."
      ]
    }
  ],

  projects: [
    {
      id: "01",
      title: "Focus-Flow",
      type: "AI Student Platform",
      desc: "An AI-powered student productivity platform hosting dynamic note interfaces, Kanban planners, and syllabus organizers. Features a rich-text Tip Tap editor with autosave, Google Drive API note storage, and NLP-based parsing to extract deadlines from text.",
      tags: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma ORM", "Tailwind CSS", "React Query", "Google Drive API"],
      features: [
        "Autosaving TipTap Editor: Rich-text editing with automatic local and cloud synchronization.",
        "Kanban Planners & Organizers: Visual boards to schedule deadlines, tasks, and syllabus progress.",
        "NLP Deadline Extraction: Automatically parses deadlines and dates from text notes to trigger alerts."
      ],
      github: "https://github.com/adityashrivastava08",
      live: ""
    },
    {
      id: "02",
      title: "Prep-Path",
      type: "AI Placement Platform",
      desc: "A mock interview and placement analytics engine. Integrates Gemini API to build track-specific AI Interviewer personas, hosts a DSA practice hub with execution evaluations, and displays progress analytics using Recharts visualizations.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB Atlas", "Gemini API", "Recharts", "NoSQL"],
      features: [
        "AI Interviewer Personas: Context-aware practice interviewers powered by the Gemini API.",
        "DSA Execution Hub: Real-time code execution with automated test-case evaluation.",
        "Recharts Data Analytics: Visualizes student preparation progress, scores, and areas of improvement."
      ],
      github: "https://github.com/adityashrivastava08/ai-interview-coach",
      live: "https://github.com/adityashrivastava08/ai-interview-coach"
    },
    {
      id: "03",
      title: "Cura-Bot",
      type: "AI Healthcare Chatbot",
      desc: "An interactive medical intake and symptom tracker chatbot designed for Vadodara Hackathon 6.0, helping screen queries and recommend local consulting tracks based on ML categorization.",
      tags: ["React.js", "Node.js", "Express.js", "API Integrations", "Healthcare Tech"],
      features: [
        "Interactive Symptom Tracker: Guided chatbot flow to trace symptoms and triage severity.",
        "ML Specialist Recommendation: Route cases to localized medical professionals based on screening categorization.",
        "Vadodara Hackathon 6.0: Created and presented as a high-fidelity prototype under hackathon constraints."
      ],
      github: "https://github.com/adityashrivastava08",
      live: ""
    },
    {
      id: "04",
      title: "UI Clones Archive",
      type: "Frontend Web",
      desc: "Fully responsive replicas of Amazon and Netflix web interfaces developed to practice advanced UI positioning, CSS state variations, image grid arrays, and global client-side state managers.",
      tags: ["React.js", "HTML5", "CSS3", "State Management", "Responsive UI"],
      features: [
        "Amazon Clone: Replicates the e-commerce layout, product sliders, and dynamic shopping cart flow.",
        "Netflix Clone: Features dynamic video trailers, layout categories, and high-fidelity page cards.",
        "Advanced CSS Layouts: Employs Flexbox, CSS Grid, and custom keyframe animations for high performance."
      ],
      github: "https://github.com/adityashrivastava08",
      live: ""
    },
    {
      id: "05",
      title: "AI Fitness Coach & Health Predictor",
      type: "Computer Vision & ML",
      desc: "An advanced, computer vision-powered health and fitness application designed to analyze user movements in real-time and predict health metrics. The system leverages machine learning to ensure proper exercise form, track repetitions, and provide automated health insights.",
      tags: ["Python", "OpenCV", "MediaPipe", "Scikit-learn", "NumPy", "Pandas", "Streamlit", "Tkinter"],
      features: [
        "Real-Time Pose Estimation: Integrates OpenCV and MediaPipe to track skeletal joints and body posture.",
        "Automated Repetition Counter: Uses algorithmic angle tracking to detect reps (squats, pushups) with form feedback.",
        "Predictive Health Analytics: Employs Scikit-learn models to analyze user metrics and assess health risks."
      ],
      github: "https://github.com/adityashrivastava08",
      live: ""
    },
    {
      id: "06",
      title: "Real-Time Currency Converter",
      type: "Frontend Web",
      desc: "A dynamic and responsive web application that provides accurate, real-time currency conversion rates for global currencies. The project focuses on seamless API integration, efficient data handling, and an intuitive user interface to deliver instantaneous financial computations.",
      tags: ["HTML5", "CSS3", "JavaScript (ES6+)", "Fetch API", "Axios", "REST API", "Responsive UI"],
      features: [
        "Live API Integration: Securely fetches up-to-the-minute exchange rates from a third-party financial REST API.",
        "Dynamic UI Updates: Instantly calculates and displays converted values dynamically without page reloads.",
        "Offline State Resilience: Robust error handling for network offline states, rate limits, and service outages."
      ],
      github: "https://github.com/adityashrivastava08",
      live: ""
    },
    {
      id: "07",
      title: "Interactive Tic-Tac-Toe Game",
      type: "Frontend Game",
      desc: "A classic, interactive web-based game designed with a strong focus on clean logic, state management, and smooth user experience. This project demonstrates core programming fundamentals, DOM manipulation, and game loop design.",
      tags: ["HTML5", "CSS3", "JavaScript", "DOM Manipulation", "State Management", "Game Loop"],
      features: [
        "Robust Game Logic: Implements matrix-checking algorithms to instantly evaluate win, loss, or tie states.",
        "Interactive State Management: Prevents overlapping moves and ensures a seamless turn-based flow.",
        "Modern UI/UX: Custom animations and visual indicators highlight the winning combinations and active turns."
      ],
      github: "https://github.com/adityashrivastava08",
      live: ""
    }
  ],

  skills: [
    {
      category: "Languages",
      items: [
        { name: "Java", iconName: "Code" },
        { name: "Python", iconName: "Terminal" },
        { name: "JavaScript", iconName: "FileJson" },
        { name: "C", iconName: "Cpu" }
      ]
    },
    {
      category: "Web & Core Frameworks",
      items: [
        { name: "React.js", iconName: "Layers" },
        { name: "Node.js", iconName: "Server" },
        { name: "Express.js", iconName: "Activity" },
        { name: "HTML & CSS", iconName: "Globe" }
      ]
    },
    {
      category: "Cloud, Tools & Concepts",
      items: [
        { name: "Google Cloud", iconName: "Cloud" },
        { name: "IBM Cloud", iconName: "CloudLightning" },
        { name: "Vercel", iconName: "ExternalLink" },
        { name: "Git & GitHub", iconName: "GitBranch" },
        { name: "Postman", iconName: "Send" },
        { name: "DSA / OOP", iconName: "HardDrive" }
      ]
    }
  ],

  certifications: [
    {
      title: "AI Fundamentals with IBM Skills Build",
      issuer: "Cisco",
      year: "2025",
      link: "#"
    },
    {
      title: "AWS Academy Cloud Foundations",
      issuer: "AWS Academy",
      year: "2024",
      link: "#"
    },
    {
      title: "Design and Analysis of Algorithms",
      issuer: "Code Tantra",
      year: "2024",
      link: "#"
    }
  ]
};
