// Replace this starter profile with your own details before publishing.
export const profile = {
  name: "Mayur Redekar",
  shortName: "Mayur",
  role: "Full-Stack Developer & DevOps Learner",
  headline: "I build digital experiences that feel alive.",
  intro:
    "I enjoy turning ideas into useful, polished web applications. I work with the MERN stack and keep exploring cloud and DevOps technologies.",
  location: "India",
  email: "hello@example.com",
  socials: [
    { label: "GitHub", url: "https://github.com/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/" },
  ],
};
export const skills = [
  {
    group: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "MongoDB"],
  },
  {
    group: "Tools & Cloud",
    items: ["Git", "GitHub", "Linux", "Docker", "AWS", "CI/CD"],
  },
];
export const starterProjects = [
  {
    title: "PocketWise",
    slug: "pocketwise",
    description:
      "A full-stack personal finance tracker for recording expenses and income, managing budgets, reviewing activity, and organizing shared spending.",
    stack: ["MongoDB", "Express", "React", "Node.js", "PWA"],
    category: "Full-stack finance application",
    featured: true,
    liveUrl: "#",
    githubUrl: "#",
    caseStudy: {
      overview:
        "PocketWise is a MERN-based personal finance application designed to make everyday money tracking easier. It brings transactions, budgets, activity summaries, exports, and shared expense tracking into one place. The app is also set up as a Progressive Web App (PWA).",
      learned: [
        "How a React frontend communicates with Express and Node.js APIs, and how application data is stored in MongoDB.",
        "How to organize transaction data so income, expenses, budgets, and summaries work together.",
        "How to build practical user workflows such as CSV and PDF exports, account access, and a PWA experience.",
        "Why deployment configuration, environment variables, database connectivity, and email delivery matter in a production application.",
      ],
      understood: [
        "The end-to-end flow of a full-stack feature: UI interaction → API request → backend logic → MongoDB → response back to the UI.",
        "The importance of keeping transaction types and their amounts consistent across forms, lists, summaries, and reports.",
        "How shared expenses need clear records of who paid, who participated, each person's share, and outstanding balances.",
        "How a PWA can make a web application feel more like an installable app on supported devices.",
      ],
      exploring: [
        "Improving shared-expense workflows for trips and events, including equal or custom splits and settlement tracking.",
        "Making finance dashboards more useful through clearer summaries, filters, and activity views.",
        "Strengthening production practices around email delivery, deployment configuration, and application reliability.",
      ],
      challenges: [
        "Refining the mobile layout so the bottom navigation and Add Transaction action feel consistent and easy to use.",
        "Making sure both money paid to someone and money received are represented clearly in the transaction flow.",
        "Working through production email delivery and deployment configuration, including environment variables and provider setup.",
        "Connecting new features to the existing production project without disturbing working functionality.",
      ],
      status: "Built and deployed; continuing to improve",
    },
  },
  {
    title: "3D Portfolio",
    slug: "3d-portfolio",
    description:
      "An interactive developer portfolio with 3D visuals, project case studies, technology exploration, and search-based navigation.",
    stack: ["React", "Three.js", "Node.js", "Express", "MongoDB"],
    category: "Creative full-stack development",
    featured: true,
    liveUrl: "#",
    githubUrl: "#",
    caseStudy: {
      overview:
        "This portfolio presents my development work, technical skills, selected projects, and ongoing learning in one interactive experience. It combines a React interface and 3D visuals with a Node.js and Express backend and MongoDB-backed content features.",
      learned: [
        "How to structure a multi-page React application and reuse components across pages.",
        "How to integrate 3D scenes into a web interface using Three.js and React Three Fiber.",
        "How to build responsive layouts and refine typography, navigation, and content hierarchy.",
        "How to present project work as a case study instead of only showing a title and technology tags.",
      ],
      understood: [
        "A portfolio should explain the problem, decisions, learning, and development process behind a project.",
        "Visual effects should support navigation and readability rather than distract from the content.",
        "A search-style interface can help visitors discover relevant portfolio sections quickly.",
      ],
      exploring: [
        "Better ways to present technical case studies, learning progress, and hands-on experiments.",
        "Performance and accessibility improvements for interactive and 3D web experiences.",
        "How to connect portfolio content to backend data while keeping useful fallback content available.",
      ],
      challenges: [
        "Balancing the 3D visual style with clean, readable content across desktop and mobile screens.",
        "Keeping navigation and search suggestions aligned with the pages that actually exist.",
        "Maintaining existing sections and functionality while making iterative design improvements.",
      ],
      status: "In progress; continuously refined",
    },
  },
  {
    title: "Job Finder",
    slug: "job-finder",
    description:
      "A job-discovery project concept focused on matching opportunities with a candidate's skills, resume, location, and work preferences.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Job APIs"],
    category: "Full-stack application concept",
    featured: false,
    liveUrl: "#",
    githubUrl: "#",
    caseStudy: {
      overview:
        "Job Finder is a project direction for reducing repetitive job searching. The planned workflow is to use a candidate's latest resume and skills to identify relevant opportunities, with filters for location, work-from-office or work-from-home, and full-time roles. Company career pages and reliable job data sources are part of the exploration.",
      learned: [
        "How to break a broad product idea into smaller workflows: profile input, job collection, filtering, matching, and results.",
        "Why job data freshness, duplicate detection, and consistent job fields matter in a job-discovery application.",
        "The trade-offs between using available job APIs and maintaining integrations with individual company career pages.",
        "Why it is better to validate a small, reliable workflow before attempting large-scale aggregation or automatic applications.",
      ],
      understood: [
        "A useful match should consider more than a job title; skills, location, employment type, and work arrangement also matter.",
        "Resume parsing and skill matching need clear rules and should not promise a perfect match.",
        "External job sources can have different formats, rate limits, and update schedules, so data collection needs a maintainable approach.",
      ],
      exploring: [
        "Resume-based skill extraction and matching job descriptions against a candidate's skills.",
        "Integrating free or accessible job APIs and company career-page sources where permitted.",
        "A daily job discovery workflow with location and work-mode filters, while avoiding unreliable or overly broad scraping.",
      ],
      challenges: [
        "Finding dependable job data sources instead of manually checking many career websites.",
        "Understanding how to normalize different job listings into one consistent result format.",
        "Keeping the first version focused rather than building too many integrations or auto-apply features before validating the core workflow.",
      ],
      status: "Concept and technical exploration",
    },
  },
];
