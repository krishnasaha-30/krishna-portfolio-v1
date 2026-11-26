import type {
  CpPlatform,
  Project,
  SkillGroup,
  TimelineItem,
} from "@/lib/types";

export const profile = {
  name: "Krishna Saha",
  role: "Full Stack Developer",
  intro:
    "I design, build and ship complete web products — interfaces in Next.js and Tailwind, APIs in Express, data in MongoDB, secured with BetterAuth.",
  // Photo lives in /public/images and is used across the hero and resume.
  image: "/images/professionalPhoto.jpg",
  resume: "/resume.pdf",
  resumePage: "/resume",
  availability: "Open to work",
  email: "shukrishna23@gmail.com",
  phone: "+880 1645-262468",
  whatsapp: "+880 1645-262468",
  socials: [
    { label: "GitHub", href: "https://github.com/krishnasaha-30" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/krishna-saha-6006ba392" },
    { label: "CodeChef", href: "https://www.codechef.com/users/krishna0323" },
    { label: "Codeforces", href: "https://codeforces.com/profile/sahaprottoy28" },
  ],
};

export const stackTicker = [
  "Next.js",
  "TypeScript",
  "JavaScript ES6+",
  "Tailwind",
  "Node.js",
  "Express",
  "MongoDB",
  "JWT",
  "BetterAuth",
  "Git & GitHub",
  "Claude Code",
  "Cursor AI",
];

// Competitive programming record, shown in the Journey section and on the resume.
export const competitiveProgramming: {
  summary: string;
  platforms: CpPlatform[];
} = {
  summary:
    "Competitive programming keeps my fundamentals sharp — reading a problem carefully, reasoning about edge cases and complexity, then shipping a correct solution under a clock. Those habits carry straight into product work.",
  platforms: [
    {
      name: "CodeChef",
      value: "2★",
      label: "Two-star rating",
      href: "https://www.codechef.com/users/krishna0323",
    },
    {
      name: "Codeforces",
      value: "150+",
      label: "Problems solved",
      href: "https://codeforces.com/profile/sahaprottoy28",
    },
  ],
};

export const about = [
  {
    label: "Journey",
    text: "I started with plain HTML and CSS, mostly curious about how a few lines of markup could turn into something people could actually use. That curiosity grew into JavaScript, then TypeScript, and eventually into building complete products — from the database schema to the last hover state. Every project since then has been a way to close one more gap between an idea and something shipped.",
  },
  {
    label: "Work I enjoy",
    text: "I enjoy the part where design and logic meet: clean interfaces that feel obvious to use, APIs that are predictable, and the small performance wins nobody notices but everybody feels. I like owning a feature end to end — modelling the data, wiring the auth, handling the edge cases, then polishing the UI until it feels finished.",
  },
  {
    label: "Off duty",
    text: "When I am away from the keyboard I am usually watching or playing cricket, sketching interface ideas in a notebook, or reading about product design and how teams build software. I also spend a fair amount of time exploring AI-assisted workflows — partly for speed, mostly because it is fun to see how far the tools can go.",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    tag: "Frontend",
    label: "Everything the visitor sees and touches.",
    accent: "#A58BFF",
    core: [
      { name: "HTML", level: 92 },
      { name: "CSS", level: 90 },
      { name: "Tailwind CSS", level: 92 },
      { name: "React", level: 88 },
      { name: "Next.js", level: 88 },
      { name: "ShadCN UI", level: 80 },
    ],
    topics: [
      "Semantic HTML5",
      "Forms & tables",
      "Audio, video & iFrame",
      "Box model",
      "Flexbox & Grid",
      "Selectors & positioning",
      "JSX & props",
      "useState & useEffect",
      "Context API",
      "Custom hooks",
      "React Router",
      "Axios",
      "File-based routing",
      "Dynamic & nested routes",
      "Layouts & templates",
      "SSR, SSG & ISR",
      "Caching & revalidation",
      "Image & font optimization",
      "Hero UI",
      "SEO & Metadata API",
      "Lazy loading",
      "DOM & BOM",
    ],
  },
  {
    tag: "Backend",
    label: "The logic, routes and services behind the UI.",
    accent: "#5EEAD4",
    core: [
      { name: "Node.js", level: 84 },
      { name: "Express", level: 86 },
      { name: "REST APIs", level: 85 },
      { name: "Middleware", level: 80 },
      { name: "Webhooks", level: 74 },
      { name: "Deployment", level: 82 },
    ],
    topics: [
      "Client-server architecture",
      "GET · POST · PUT · PATCH · DELETE",
      "Modular / MVC pattern",
      "Next.js API routes",
      "Protected routes",
      "Full-stack architecture",
      "TypeScript integration",
      "Backend & frontend deployment",
      "Custom domain & SSL",
    ],
  },
  {
    tag: "Database",
    label: "Modelling, storing and shaping the information.",
    accent: "#4ADE80",
    core: [
      { name: "MongoDB", level: 84 },
      { name: "Mongoose", level: 82 },
      { name: "CRUD", level: 88 },
      { name: "Aggregation pipeline", level: 74 },
      { name: "Schema design", level: 80 },
    ],
    topics: [
      "MongoDB Atlas",
      "Query & update operators",
      "ODM modelling",
      "BetterAuth MongoDB adapter",
      "AI schema generation",
    ],
  },
  {
    tag: "Auth & Payments",
    label: "Who gets in, what they can do and how they pay.",
    accent: "#FF5FA2",
    core: [
      { name: "BetterAuth", level: 80 },
      { name: "JWT", level: 78 },
      { name: "OAuth", level: 80 },
      { name: "RBAC", level: 78 },
      { name: "Stripe", level: 76 },
      { name: "SSLCommerz", level: 72 },
    ],
    topics: [
      "Credentials sign in / sign up",
      "Google & GitHub OAuth",
      "Session management",
      "HTTPOnly cookies",
      "Route protection & middleware",
      "Password reset",
      "Email verification",
      "Profile update & image upload",
      "Change password flow",
      "Stripe webhooks",
    ],
  },
  {
    tag: "Languages & Core",
    label: "The fundamentals everything else is built on.",
    accent: "#FFD166",
    core: [
      { name: "JavaScript ES6+", level: 88 },
      { name: "TypeScript", level: 82 },
      { name: "OOP", level: 82 },
      { name: "Async / await", level: 80 },
      { name: "Logic & problem solving", level: 85 },
      { name: "Competitive programming", level: 85 },
    ],
    topics: [
      "CodeChef · 2★ rating",
      "Codeforces · 150+ solved",
      "var · let · const",
      "Arrow functions & template strings",
      "Spread, rest & destructuring",
      "Map · filter · find · reduce",
      "Closures, scope & hoisting",
      "Promises & callbacks",
      "Pass by value vs reference",
      "Primitive vs non-primitive",
      "Interfaces & generics",
      "Enums & utility types",
      "Classes & inheritance",
      "Access modifiers",
      "Polymorphism & abstraction",
      "Encapsulation",
    ],
  },
  {
    tag: "AI & Tools",
    label: "The workflow that keeps delivery fast and clean.",
    accent: "#FB923C",
    core: [
      { name: "Claude Code", level: 90 },
      { name: "Cursor AI", level: 88 },
      { name: "V0", level: 75 },
      { name: "Git & GitHub", level: 86 },
      { name: "Ollama", level: 70 },
      { name: "Prompt engineering", level: 82 },
    ],
    topics: [
      "Bolt",
      "Lovable",
      "Generative UI",
      "AI code review & refactoring",
      "AI-assisted debugging",
      "Prototyping with AI",
      "PRD & requirement analysis",
      "GitHub Pages hosting",
      "Vercel deployment",
      "UAT testing",
      "Project video presentation",
    ],
  },
];

export const education: TimelineItem[] = [
  {
    period: "2023 – 2027 (Expected)",
    title: "B.Sc. in Computer Science & Engineering",
    meta: "Netrokona University · CGPA 3.77 (till 3rd year)",
    description:
      "Core coursework in Data Structures, Algorithms, Object-Oriented Programming, Database Management, and Software Engineering. Sharpening problem-solving skills and building modern web applications.",
  },
  {
    period: "2024 – Present",
    title: "Full-stack web development",
    meta: "Self-directed · Project based",
    description:
      "Web fundamentals, JavaScript & ES6, TypeScript & OOP, Next.js, authentication, Node/Express/MongoDB.",
  },
];

export const experience: TimelineItem[] = [
  {
    period: "2024 – PRESENT",
    title: "Full-Stack Web Developer",
    meta: "Personal Projects & Open Source",
    description:
      "Architected and shipped full-stack web applications including BookNook (community library), MentorLagbe (tutor marketplace), and BazarDor (price tracker) with Next.js, Express, MongoDB, and BetterAuth.",
  },
];

export const projects: Project[] = [
  {
    slug: "booknook",
    title: "BookNook",
    summary:
      "A community-powered online library where readers share books, borrow them for seven days and track their own shelf.",
    description:
      "BookNook turns a personal bookshelf into a shared one. Readers list books they are willing to lend, browse what the community has available, and borrow a copy for seven days before it returns to the shelf. BetterAuth handles accounts and profile photos, while a separate Express API owns listings and the borrow lifecycle.",
    image: "/images/projects/bookNookHomePage.png",
    year: "2026",
    category: "Web app · Community library",
    role: "Full stack · Solo",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "BetterAuth",
      "Express",
      "MongoDB",
      "ImgBB",
    ],
    features: [
      "Browse the community shelf with title and author search, category filters and newest or oldest sorting",
      "Borrow an available copy for seven days, then return it from your account",
      "Add, edit and remove your own listings, with cover images hosted on ImgBB",
      "Profile management with email/password sign-in and optional Google OAuth",
      "Track active and returned borrows alongside the listings you own",
      "Responsive UI with light and dark themes",
    ],
    live: "https://book-nook-app-two.vercel.app",
    client: "https://github.com/krishnasaha-30/book-nook-app",
    server: "https://github.com/krishnasaha-30/book-nook-server",
    screens: [
      {
        src: "/images/projects/bookNook1.png",
        alt: "BookNook My Books page listing the copies a reader is sharing",
        caption:
          "My Books — every copy you share, how many are on the shelf, and the tools to edit or remove them.",
      },
      {
        src: "/images/projects/bookNook2.png",
        alt: "BookNook My Borrows page with due dates, overdue warnings and return buttons",
        caption:
          "My Borrows — due dates and overdue warnings, with a one-click return for each copy.",
      },
      {
        src: "/images/projects/BookNook4.png",
        alt: "BookNook All Books page with search, category filters and sorting",
        caption:
          "All Books — search by title or author, filter by category and sort by newest or oldest.",
      },
      {
        src: "/images/projects/BookNook5.png",
        alt: "BookNook Add Book form with details, copies and cover upload",
        caption:
          "Add a book — title, author, category, copies on your shelf and a cover upload or image URL.",
      },
      {
        src: "/images/projects/bookNook3.png",
        alt: "BookNook reader profile page with name, email and profile photo",
        caption:
          "Reader profile — name and profile photo, with the email managed by the sign-in provider.",
      },
    ],
    challenges: [
      "Keeping listings and borrow state consistent across the Next.js client and the separate Express API, including which copies are actually available.",
      "Enforcing the seven-day borrow window on the server so a copy cannot be borrowed twice or kept past its return date.",
      "Uploading images at two different limits — book covers up to 10 MB through ImgBB and profile photos up to 4 MB stored in MongoDB — without blocking the form.",
    ],
    improvements: [
      "Add due-date reminders and a waitlist for titles that are currently borrowed.",
      "Introduce reader reviews and ratings so the community can signal good finds.",
      "Cover the borrow and return flows with end-to-end tests before deployment.",
    ],
  },
  {
    slug: "mentorlagbe",
    title: "MentorLagbe",
    summary:
      "A full-stack tutor marketplace where tutors publish tuition posts, students apply, and admins keep the ecosystem honest.",
    description:
      "MentorLagbe connects students looking for tutoring with tutors offering it. Tutors publish tuition posts, admins approve or reject them, and students browse the approved listings and apply. Every role has its own protected dashboard, reviews are collected after completed tuitions, and pro plans are billed through Stripe.",
    image: "/images/projects/mentorLagbeHomePage.png",
    year: "2026",
    category: "Marketplace · EdTech",
    role: "Full stack · Solo",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "BetterAuth",
      "Express",
      "MongoDB",
      "Stripe",
    ],
    features: [
      "Email and password auth through BetterAuth, with JWT-secured API calls",
      "Three roles — admin, tutor and student — each with its own protected dashboard",
      "Tutors publish tuition posts; admins approve or reject them before students see them",
      "Students apply to tuitions and tutors accept or decline from their dashboard",
      "Stripe Checkout subscriptions with webhooks keeping pro plans in sync",
      "Reviews after completed tuitions and an admin overview of users, applications and revenue",
    ],
    live: "https://mentor-lagbe-client-six.vercel.app",
    client: "https://github.com/krishnasaha-30/mentor-lagbe-client",
    server: "https://github.com/krishnasaha-30/mentor-lagbe-server",
    screens: [
      {
        src: "/images/projects/mentorLagbeDashboard.png",
        alt: "MentorLagbe tutor dashboard with posted tuitions, applicants and subscription plan",
        caption:
          "Tutor dashboard — posted tuitions, active applicants and the current plan in one view",
      },
    ],
    challenges: [
      "Keeping the Next.js client and the Express API on one auth contract: the API verifies EdDSA JWTs against BetterAuth's JWKS endpoint instead of trusting client-side sessions.",
      "Making role-based access safe, so admin, tutor and student routes are enforced on the API and not just hidden in the UI.",
      "Syncing Stripe subscription state through webhooks so a pro plan stays correct even when checkout finishes while the user is away from the page.",
    ],
    improvements: [
      "Add in-app messaging so students and tutors never need to exchange phone numbers.",
      "Introduce verified tutor badges and surface average ratings on listing cards.",
      "Cover the application and subscription flows with automated tests before each deployment.",
    ],
  },
  {
    slug: "bazardor",
    title: "BazarDor",
    summary:
      "A Bengali-first market price tracker for everyday essentials, with daily movers and per-bazar breakdowns.",
    description:
      "BazarDor (বাজার দর) answers one everyday question: what does the market cost today? It tracks essentials such as rice, lentils, oil, vegetables, fish and meat, highlights what got cheaper or more expensive, and breaks each product's price down bazar by bazar once a reader signs in.",
    image: "/images/projects/bazarDorHomePage.png",
    year: "2026",
    category: "Web app · Price tracking",
    role: "Full stack · Solo",
    stack: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "daisyUI",
      "BetterAuth",
      "MongoDB",
    ],
    features: [
      "Infinite price ticker showing each product's emoji, price per unit and daily ▲/▼ change",
      "Daily top movers — the six biggest rises and falls — above the full product grid",
      "Category pages with price sorting that understands Bengali numerals, plus skeleton loaders",
      "Protected product pages with minimum, maximum and average prices and a per-bazar breakdown",
      "Email/password, Google and GitHub sign-in, with toast feedback and profile editing",
      "Bengali date and number formatting throughout, a custom 404 page and a responsive layout",
    ],
    live: "https://bazar-dor-app-theta.vercel.app",
    client: "https://github.com/krishnasaha-30/bazar-dor-app",
    challenges: [
      "Sorting prices written in Bengali numerals, where a plain numeric sort quietly produces the wrong order until the digits are normalised first.",
      "Keeping the marquee ticker smooth while it renders emoji, units and percentage changes for every product.",
      "Aggregating minimum, maximum and average prices across bazars so each protected product page stays accurate as prices change.",
    ],
    improvements: [
      "Add price history charts so readers can see a product's trend over weeks, not just today.",
      "Give admins a small dashboard for entering and approving daily prices.",
      "Add price-drop alerts and offline support so the list still works on a weak connection.",
    ],
  },
];
