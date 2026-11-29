export interface Experience {
  role: string;
  company: string;
  duration: string;
  location: string;
  badges: string[];
  achievements: string[];
}

export const experiences: Experience[] = [
  {
    role: "Software Engineer",
    company: "NeuroStellar",
    duration: "Jan 2026 – Present",
    location: "Chennai, India",
    badges: ["60% faster reports", "40% faster BLE", "~$200/mo saved", "Live tournament platform"],
    achievements: [
      "Built the AWS serverless backend for Orbit's chess-tournament platform (22 Lambda functions, 15 DynamoDB tables, HTTP + WebSocket API Gateway, SQS, EventBridge, Cognito JWT auth) that records EEG headband data during live rounds and turns it into a leaderboard and per-round review; operated it live at a 5-round, 18-player event on 2026-10-11",
      "Integrated the CircleChess game platform through HMAC-signed, de-duplicated webhooks with auto-stop on game finish, game-to-recording linking and roster checks; load-tested with 24 simulated phones and 12 simultaneous game-finished webhooks (0 Lambda errors, 24/24 connected in 2 s)",
      "Designed the real-time WebSocket layer (heartbeats, ack'd Start/Stop commands, live dashboard fan-out); root-caused stale connections from API Gateway limits during the live event and shipped a fix that retries and prunes dead connections",
      "Built an AWS serverless report-generation pipeline (S3 → SQS → Lambda) with a Dockerized Python service, cutting end-to-end processing time by ~60%; added CloudWatch/SNS alerting for ~50% faster error detection",
      "Designed a per-user AWS KMS-wrapped master key + per-file data key encryption architecture (AES-256-GCM) for sensitive EEG data, enabling offline on-device encryption with independent server-side decryption",
      "Rearchitected the Flutter app's BLE layer with isolates and foreground services (connection time down ~40%, BLE crash reports down ~30%); added a band-health watchdog and MTU/slow-stream recovery after a data-loss analysis of the live event",
      "Shipped an offline-first Flutter app overhaul: Isar_plus sync queue (replacing AWS DataStore), health-data sync via flutter_health + WorkManager, UI redesign, privacy/consent flow, and Play Store / TestFlight release pipeline (GitHub Actions)",
      "Built an LLM coach assistant (Groq, Pinecone retrieval, Python Lambda) where numbers are computed in code and safety rules run before any model call; backed by 187 offline tests and a 308-question behavioural test set",
      "Revamped the Flutter Desktop admin console (live control of all phones, roster import, tournament setup) and cut cloud costs: right-sized Lambda memory 1024→256 MB, traced a surprise AWS bill to CloudTrail data events, and saved ~$200/month by replacing SageMaker with a Dockerized Lambda (validated on GCP Cloud Run)"
    ],
  },
  {
    role: "Freelance Full-Stack Developer",
    company: "Feminaura",
    duration: "May 2026 – Present",
    location: "Remote",
    badges: ["Web + mobile", "Built from scratch", "Live on feminauraplus.com"],
    achievements: [
      "Built Feminaura's menstrual-wellbeing Flutter app from scratch: onboarding, Google sign-in, cycle calendar, period logging, daily reflections and a readiness score, with local storage in Isar",
      "Developed and launched the company website with Next.js, TypeScript, Tailwind CSS and GSAP from the designer's Figma files, then deployed it on Vercel with a custom domain from Hostinger",
      "Integrated a Bluetooth Low Energy wearable: scanning, auto-reconnect with exponential backoff, battery status, and timed sessions that keep running in an Android foreground service",
      "Secured cloud data with per-user Firestore rules and set up a Bitbucket Pipelines workflow for Android APK builds",
      "Added scroll-driven animations with reduced-motion support, a file-based MDX blog with RSS and sitemap, social previews, Google Analytics and Playwright end-to-end tests"
    ],
  },
  {
    role: "Software Developer",
    company: "7 Dots Smart Solutions",
    duration: "Dec 2024 – Nov 2025",
    location: "Hyderabad, India",
    badges: ["Lighthouse 20 → 80", "2.5× faster loads", "99% crash-free", "10K+ users"],
    achievements: [
      "Led the complete UI revamp of EventReply, improving Lighthouse score from ~20% to 80% and achieving ~2.5× faster loads through Core Web Vitals optimization, code-splitting, lazy loading, caching and WCAG-aware fixes.",
      "Built an Ionic/Angular application from scratch with social-media and real-time chat features over WebSockets on a serverless AWS Lambda backend, maintaining 99% crash-free sessions across apps serving 10,000+ users.",
      "Built a MongoDB-backed web-scraping pipeline that harvested ~200K business records from public directories for lead generation.",
      "Cut median admin dashboard load time by ~45%; automated Android & iOS builds with GitLab CI/CD, reducing manual deployment time by ~40%.",
      "Integrated Sentry release health and alerting (unresolved production issues down ~35%), wrote Jest unit/integration tests for critical flows, and built Spring Boot REST APIs for autocomplete and search utilities."
    ],
  },
  {
    role: "Front-End Developer Intern",
    company: "7 Dots Smart Solutions",
    duration: "Jun 2024 – Nov 2024",
    location: "Hyderabad, India",
    badges: ["15+ priority issues", "30% better layout stability"],
    achievements: [
      "Implemented a modular Angular admin console, reducing load time and improving maintainability.",
      "Built an Ionic/Angular application from scratch with secure login, buy/sell and event-creation modules, improving layout stability by ~30%.",
      "Resolved 15+ high-priority Jira issues during early production cycles and collaborated with backend teams on API integration and data-fetch patterns."
    ],
  },
  {
    role: "MERN/NLP Intern",
    company: "Solomons Internationals",
    duration: "Apr 2024 – Jun 2024",
    location: "Tenali, India",
    badges: ["NLP backend", "Shipped to production"],
    achievements: [
      "Built the Flask backend for a full NLP-model example inside an educational MERN platform, integrated it with an Express server and connected it end-to-end to the React frontend; shipped to production."
    ],
  },
];
