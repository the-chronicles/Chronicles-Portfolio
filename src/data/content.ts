// Everything the site says lives here. Edit this file to update the portfolio.

export const site = {
  name: "Oluwaseun Akeredolu",
  brand: "Chronicles",
  role: "Frontend & mobile engineer",
  email: "oluseungideon@gmail.com",
  github: "https://github.com/the-chronicles",
  githubLabel: "github.com/the-chronicles",
  linkedin: "https://www.linkedin.com/in/oluwaseun-akeredolu-7aa1801b2",
  location: "Nigeria · remote · UTC+1",
  availability: "Open to roles & contracts",
  headline: "Built to ship.",
  subline:
    "Web and mobile apps in React, Next.js and React Native, from first screen to the app stores.",
  lede: "Four years of production web and mobile work across fintech, edtech, sports tech, SaaS and community platforms.",
};

export const facts = [
  { value: 4, suffix: "+", label: "years shipping web & mobile" },
  { value: 6, suffix: "", label: "apps live on the App Store & Google Play" },
  { value: 8, suffix: "", label: "websites in production" },
  { value: 40, suffix: "+", label: "developers trained and mentored" },
];

export const stack = [
  "React",
  "Next.js",
  "TypeScript",
  "React Native",
  "Expo",
  "Node.js",
  "NestJS",
  "Express",
  "PostgreSQL",
  "MongoDB",
  "Firebase",
  "Tailwind CSS",
  "EAS Build",
  "Vercel",
];

export const approach =
  "I take a design and turn it into typed, reusable components, wire them to the backend and get them live, whether that's a Vercel deploy or an App Store review. Teams get code they can keep building on.";

export type StoreLink = { label: string; href: string };
export type Project = {
  name: string;
  description: string;
  sector: string;
  links: StoreLink[];
};

export const apps: Project[] = [
  {
    name: "Athletic Station",
    description:
      "Fitness app for students and personal trainers: AI-generated workouts, a 3D exercise library and trainer matching.",
    sector: "Health & fitness",
    links: [
      { label: "App Store", href: "https://apps.apple.com/ng/app/athletic-station/id6801534909" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.athleticstation.fitness" },
    ],
  },
  {
    name: "Kanoa",
    description:
      "Marketplace for booking tours, rentals, transfers and local services in Venezuela, with tools for providers to run bookings.",
    sector: "Travel",
    links: [
      { label: "App Store", href: "https://apps.apple.com/ng/app/kanoa/id6771404099" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.kanoatour.mobile" },
    ],
  },
  {
    name: "RDO Pro",
    description: "Daily construction reports, digitised, for construction teams and companies.",
    sector: "Construction",
    links: [{ label: "App Store", href: "https://apps.apple.com/ng/app/rdo-pro/id6767639886" }],
  },
  {
    name: "Outlo",
    description: "Find and book things to do nearby: events, workshops, restaurants and weekend plans.",
    sector: "Local discovery",
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/outlo/id6753698621" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.lovemapapp.mobile" },
    ],
  },
  {
    name: "TMO-VCGreen",
    description:
      "Field app that activates and controls bio-hygiene equipment over Bluetooth LE, logging operators and service orders.",
    sector: "IoT · enterprise",
    links: [{ label: "App Store", href: "https://apps.apple.com/app/tmo-vcgreen/id6770308213" }],
  },
  {
    name: "CompartoUY",
    description: "Social app for profiles, photo posts and real-time notifications.",
    sector: "Social",
    links: [
      { label: "App Store", href: "https://apps.apple.com/app/compartouy/id6758466649" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.kairiku.socialapp" },
    ],
  },
];

export const websites: Project[] = [
  {
    name: "Athlume",
    description: "Visibility platform for youth athletes: profiles, stats, highlights and athlete search.",
    sector: "Sports tech",
    links: [{ label: "Live site", href: "https://www.athlumesports.com/" }],
  },
  {
    name: "Mypeep",
    description: "Goal tracking, group commitment circles and progress monitoring for a personal growth platform.",
    sector: "Fintech · growth",
    links: [{ label: "Live site", href: "https://mypeepapp.com/" }],
  },
  {
    name: "BudWallet",
    description: "Budgeting wallet site: three focused budgets, auto-returns and spending blocked past the limit.",
    sector: "Fintech",
    links: [{ label: "Live site", href: "https://bud-wallet-lxab.vercel.app/" }],
  },
  {
    name: "Brook",
    description: "Business loan platform: fast applications, disbursement to wallet, flexible and automated repayments.",
    sector: "Fintech · SaaS",
    links: [{ label: "Live site", href: "https://brook-livid.vercel.app/" }],
  },
  {
    name: "MASS Movement UK",
    description: "Site for a UK Christian charity: events with registration, activities carousel and volunteer sign-up.",
    sector: "Charity · UK",
    links: [{ label: "Live site", href: "http://massmovementuk.com/" }],
  },
  {
    name: "Evangelist Tolucci",
    description: "Digital ministry platform with sermons, a 30-day devotional, books, music and newsletter sign-up.",
    sector: "Ministry",
    links: [{ label: "Live site", href: "https://www.evangelisttolucci.com/" }],
  },
  {
    name: "RCCG MPS",
    description: "Church website with online giving, a media archive and contact.",
    sector: "Church",
    links: [{ label: "Live site", href: "https://mps-website-gamma.vercel.app/" }],
  },
  {
    name: "David Blaq",
    description: "Portfolio for a Lagos cinematographer, with services and his creative camp for emerging creatives.",
    sector: "Creative",
    links: [{ label: "Live site", href: "https://david-blaq.vercel.app/" }],
  },
];

export const experience = [
  {
    years: "2025 – now",
    role: "Senior Frontend Web Developer",
    company: "Overbrim Technology",
    summary:
      "Lead frontend on several web platforms, including Athlume and the CIT Tech Community site. API and auth integration, frontend architecture and code quality.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "Vercel"],
  },
  {
    years: "2025",
    role: "Mobile Engineer",
    company: "Markerta",
    summary:
      "Cross-platform React Native apps with Firebase auth, analytics and push notifications, plus Android and iOS releases.",
    stack: ["React Native", "Expo", "Firebase", "EAS"],
  },
  {
    years: "2024 – 2025",
    role: "Frontend Web Developer",
    company: "EdStack",
    summary:
      "Frontend for a video-course learning platform: course discovery, learning dashboards, auth and progress tracking.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind"],
  },
  {
    years: "2023 – 2024",
    role: "Mobile Engineer",
    company: "Moksa",
    summary: "React Native apps for international users, built with a distributed team across time zones.",
    stack: ["React Native", "Firebase", "REST"],
  },
  {
    years: "2022 – 2023",
    role: "Frontend Engineer",
    company: "Aerxel",
    summary: "Responsive React web apps and reusable component libraries.",
    stack: ["React", "JavaScript", "Bootstrap"],
  },
];

export const extras = [
  {
    label: "Mentorship",
    text: "Trained and mentored 40+ developers in React, Git and responsive design through the TechUp programme.",
  },
  {
    label: "Education",
    text: "B.Tech Computer Science, Ladoke Akintola University of Technology, 2020 – 2025.",
  },
];

export const services = [
  {
    title: "Web apps & sites",
    text: "Product frontends, dashboards and marketing sites with typed, reusable components, wired to your API and deployed.",
    stack: ["React", "Next.js", "TypeScript", "Tailwind"],
  },
  {
    title: "Mobile apps",
    text: "iOS and Android apps with auth, push notifications and payments, taken through builds and store review.",
    stack: ["React Native", "Expo", "Firebase", "EAS"],
  },
  {
    title: "APIs & integrations",
    text: "The backend pieces a product needs: REST APIs, auth, databases, payment providers, VPS deploys and CI.",
    stack: ["Node.js", "Express", "NestJS", "MongoDB", "PostgreSQL"],
  },
];

export const enquiryTypes = [
  "Contract · web app",
  "Contract · mobile app",
  "Contract · web + mobile",
  "Full-time role",
  "Something else",
];
