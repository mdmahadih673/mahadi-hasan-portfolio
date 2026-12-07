export const projectsData = [
  {
    id: "wanderlast",
    number: "01",
    title: "Wanderlast",
    tagline: "Discover your next adventure",
    category: "Travel Booking Platform",
    year: "2026",
    image: "/images/project-wanderlust.webp",
    overview: "Wanderlast is a travel booking app for discovering destinations and planning trips. Visitors can browse curated travel experiences and search by location, date or duration, budget, and group size. Signed-in users can book or cancel trips and manage destination listings.",
    technologies: ["Next.js", "React", "Tailwind CSS", "Better Auth", "Express.js", "MongoDB"],
    features: [
      "Search trips by location, date or duration, budget, and number of travelers",
      "Browse featured destinations with trip duration, price, and ratings",
      "Create an account and manage bookings, including cancellation",
      "Add, edit, and remove destination listings when signed in",
      "Separate Next.js frontend and Express API backed by MongoDB"
    ],
    challenges: [
      "Connecting account sessions to protected booking and destination management actions",
      "Keeping trip search, destination details, and booking flows consistent across the frontend and API",
      "Deploying the Next.js application and Express API as separate services"
    ],
    futurePlans: [
      "Add booking status updates and trip reminders for travelers",
      "Improve destination discovery with richer filters and saved trips",
      "Add automated checks for sign in, booking, cancellation, and destination management"
    ],
    github: "https://github.com/mdmahadih673/wanderlust",
    backendGithub: "https://github.com/mdmahadih673/wanderlust-sarver",
    live: "https://wanderlust-orpin-pi.vercel.app/",
    backendLive: "https://wanderlust-sarver.vercel.app/",
    layoutVariant: "editorial-left"
  },
  {
    id: "mentorlagbe",
    number: "02",
    title: "MentorLagbe",
    tagline: "Find the tutor who fits the way you learn",
    category: "Tuition & Mentorship Platform",
    year: "2026",
    image: "/images/project-mentorlagbe.png",
    overview: "MentorLagbe connects students with tutors through reviewed tuition listings, applications, and role-based dashboards. Students can search and filter active opportunities, apply, and follow updates. Tutors can publish listings and manage applicants, while admins moderate posts and transactions.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Better Auth", "Express.js", "MongoDB", "Stripe"],
    features: [
      "Search, filter, and sort approved tuition posts by subject, class, location, mode, and fee",
      "Separate student, tutor, and admin dashboards with role-aware access",
      "Apply for lessons and track application status; tutors can review and respond to applicants",
      "Admin tools for user management, tuition moderation, and transaction review",
      "Stripe-powered Pro plans for students and tutors"
    ],
    challenges: [
      "Coordinating role-specific permissions across student, tutor, and admin workflows",
      "Keeping tuition approval, visibility, and applications in sync across the frontend and API",
      "Verifying authenticated API requests and subscription payments across separate services"
    ],
    futurePlans: [
      "Add saved tuition listings, richer recommendations, and real-time application notifications",
      "Add automated end-to-end checks for authentication, applications, moderation, and payments",
      "Expand search with server-side pagination and more precise schedule and location filters"
    ],
    github: "https://github.com/mdmahadih673/mentorlagbe-frontend",
    backendGithub: "https://github.com/mdmahadih673/mentorlagbe-backend",
    live: "https://mentorlagbe-frontend.vercel.app/",
    backendLive: "https://mentorlagbe-backend.vercel.app/",
    layoutVariant: "editorial-left"
  },
  {
    id: "hireloop",
    number: "03",
    title: "Hireloop",
    tagline: "Find work. Hire talent.",
    category: "Job Search & Recruitment Platform",
    year: "2026",
    image: "/images/project-hireloop.png",
    overview: "Hireloop brings job seekers and recruiters into one platform. Job seekers can browse openings, apply, and follow application updates. Recruiters can publish roles, review applicants, and manage hiring progress. One-time Premium plans are available to both sides.",
    technologies: ["Next.js", "React", "TypeScript", "Better Auth", "Express.js", "MongoDB", "Stripe"],
    features: [
      "Browse and filter open roles, and discover companies hiring through the platform",
      "Apply for jobs and track application status from a seeker dashboard",
      "Publish job openings and review applicants through recruiter tools",
      "Role-specific recruiter and job-seeker dashboards with Premium access options",
      "Authenticated frontend-to-API requests and Stripe checkout support"
    ],
    challenges: [
      "Building distinct job-seeker and recruiter workflows around a shared job and application system",
      "Forwarding authenticated sessions through the frontend API proxy to the backend",
      "Keeping Premium access and payment handling consistent across both user roles"
    ],
    futurePlans: [
      "Add saved jobs, job alerts, and richer application timeline notifications",
      "Add recruiter analytics for job views, application volume, and hiring progress",
      "Expand filtering and add automated checks for role access and application workflows"
    ],
    github: "https://github.com/mdmahadih673/hireloop-client",
    backendGithub: "https://github.com/mdmahadih673/hireloop-sarver",
    live: "https://hireloop-client-jets.vercel.app/",
    backendLive: "https://hireloop-sarver.vercel.app/",
    layoutVariant: "editorial-right"
  },
  {
    id: "booknook",
    number: "04",
    title: "BookNook",
    tagline: "A Community Library for Discovering, Sharing & Borrowing Books",
    category: "Full-Stack Library Platform",
    year: "2026",
    image: "/images/project-booknook.png",
    overview: "BookNook is an online library where readers can browse and sort books, borrow available copies for 14 days, and manage the books they contribute. Members can sign in with email and social providers, maintain a profile, and upload book covers.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Better Auth", "Express.js", "MongoDB", "ImgBB"],
    features: [
      "Browse, search, and sort a shared collection by title, availability, or newest first",
      "Register or sign in with email/password, Google, or GitHub",
      "Add, edit, and delete books, including uploaded cover images",
      "Borrow available copies for 14 days and return them from a personal borrow list",
      "Manage a profile with an editable name and uploaded profile photo",
      "Responsive pages with loading states and a custom not-found page"
    ],
    challenges: [
      "Connecting Better Auth identity on the frontend with JWT-protected Express API requests",
      "Keeping book ownership and borrow/return actions scoped to the authenticated member",
      "Handling book-copy availability and borrow records consistently with MongoDB",
      "Supporting book-cover and profile-photo uploads through ImgBB"
    ],
    futurePlans: [
      "Add automated tests for authentication, book management, and borrow/return flows",
      "Improve discovery with richer filters, pagination, and saved-book lists",
      "Add borrowing reminders and clearer due-date status for readers"
    ],
    github: "https://github.com/mdmahadih673/BookNook-frontend",
    backendGithub: "https://github.com/mdmahadih673/BookNook-backend",
    live: "https://book-nook-frontend-two.vercel.app/",
    layoutVariant: "editorial-left"
  },
  {
    id: "bangla-news-24",
    number: "05",
    title: "Bangla News 24",
    tagline: "Real-Time Digital Journalism & News Aggregator",
    category: "Full-Stack Media Portal",
    year: "2026",
    image: "/images/project-banglanews-real.png",
    overview: "A modern digital journalism portal engineered for rapid content delivery and breaking news reporting. Powered by Next.js, featuring live breaking news tickers (সর্বশেষ সংবাদ), dynamic multi-category routing (রাজনীতি, বিশ্ব, অর্থনীতি, প্রযুক্তি), top-read rankings, and responsive Bengali typography.",
    technologies: ["Next.js", "React", "Tailwind CSS", "REST API", "Vercel"],
    features: [
      "Live breaking news marquee ticker with real-time timestamp synchronization",
      "Dynamic multi-category routing and dedicated editorial column layouts",
      "Most-read ranking system (সর্বাধিক পঠিত) and clean article viewer",
      "Fully responsive mobile-first typography optimized for high readability"
    ],
    challenges: [
      "Organizing many Bengali news categories and article layouts while keeping navigation easy to follow",
      "Making the editorial typography readable across desktop and smaller mobile screens",
      "Presenting breaking-news and timestamp elements clearly without overwhelming the page"
    ],
    futurePlans: [
      "Connect the interface to a managed news API or editorial CMS for regularly updated stories",
      "Add article search, bookmarks, and richer reading preferences",
      "Improve accessibility and performance with ongoing real-device testing"
    ],
    github: "https://github.com/mdmahadih673/bangla-news-24",
    live: "https://bangla-news-24-rho.vercel.app/",
    layoutVariant: "editorial-left"
  },
  {
    id: "bazar-dor",
    number: "06",
    title: "Bazar Dor (বাজার দর)",
    tagline: "Daily Commodity Price Tracker & Market Analytics",
    category: "Full-Stack Web Application",
    year: "2026",
    image: "/images/project-bazardor-real.png",
    overview: "A specialized Bengali web platform that tracks daily grocery and essential commodity market rates (চাল, ডাল, তেল, সবজি, মাছ, মাংস). Provides transparent market analytics, price change indicators with percentage tags (আজ দাম বেড়েছে/কমেছে), and itemized search to empower consumers.",
    technologies: ["Next.js", "React", "Tailwind CSS", "State Management", "Vercel"],
    features: [
      "Dynamic category filtering for essential groceries and daily staples",
      "Live price fluctuation badges displaying percentage increases and drops",
      "Itemized search and market-based min/max rate comparisons",
      "Fast client-side state handling and accessible responsive grid design"
    ],
    challenges: [
      "Presenting changing commodity prices in a way that is easy to compare at a glance",
      "Designing useful category filters and search for a broad range of Bengali grocery items",
      "Keeping price and percentage-change indicators understandable on narrow screens"
    ],
    futurePlans: [
      "Add a trusted data-entry workflow and historical price charts",
      "Show market and location-specific price comparisons with clear data timestamps",
      "Add saved items and alerts for selected price changes"
    ],
    github: "https://github.com/mdmahadih673/assignment-7",
    live: "https://assignment-7-flw1.vercel.app/",
    layoutVariant: "editorial-right"
  },
  {
    id: "fitlog",
    number: "07",
    title: "FitLog",
    tagline: "Minimalist Workout Companion & Routine Planner",
    category: "Interactive Fitness Application",
    year: "2026",
    image: "/images/project-fitlog-real.png",
    overview: "A dark-themed gym companion and workout planner designed for athletes and lifters. Features an illustrated exercise library covering 12 major lifts, custom routine building, and interactive workout set tracking.",
    technologies: ["React", "JavaScript (ES6+)", "Tailwind CSS", "State Management", "Vercel"],
    features: [
      "Curated exercise library covering 12 major lifts across all muscle groups",
      "Interactive workout planner with real-time set tracking and saved routines",
      "High-contrast dark gym UI with responsive card layouts and fluid animations",
      "Active routine counter, plan builder, and fast client-side state persistence"
    ],
    challenges: [
      "Making exercise selection and workout planning simple to use during a training session",
      "Keeping set tracking and routine state consistent as users interact with the planner",
      "Balancing a high-contrast dark visual style with clear, readable controls"
    ],
    futurePlans: [
      "Add user accounts and cloud-synced workout history",
      "Let users create custom exercises and review progress over time",
      "Improve routine sharing and accessibility for keyboard and assistive-technology users"
    ],
    github: "https://github.com/mdmahadih673/assienment-6",
    live: "https://assienment-6.vercel.app/",
    layoutVariant: "editorial-full"
  },
  {
    id: "frostfit",
    number: "08",
    title: "FrostFit",
    tagline: "Technical outerwear for the wild cold",
    category: "Full Stack Winter Wear Commerce Platform",
    year: "2026",
    image: "/images/project-frostfit.webp",
    overview: "FrostFit is a winter wear storefront for discovering seasonal outerwear and managing purchases. Customers can browse products, save items, place and track orders, manage delivery details, and review delivered products. Seller tools support product listings, order handling, analytics, and payouts, while administrators manage the catalog, homepage banners, users, and platform activity.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Better Auth", "Express.js", "MongoDB", "Stripe"],
    features: [
      "Browse winter and summer collections with product detail pages",
      "Customer accounts with saved products, addresses, orders, and product reviews",
      "Seller dashboard for product listings, order management, analytics, and payouts",
      "Admin tools for catalog moderation, homepage banners, users, and platform activity",
      "Stripe payment integration for purchases and seller plan upgrades"
    ],
    challenges: [
      "Coordinating customer, seller, and admin permissions across separate workflows",
      "Keeping product stock, orders, reviews, and saved items consistent between the Next.js app and Express API",
      "Handling checkout and seller payments with Stripe while persisting order and payout records in MongoDB"
    ],
    futurePlans: [
      "Add automated end-to-end checks for shopping, checkout, seller tools, and admin actions",
      "Improve product discovery with richer filters, saved search, and stock notifications",
      "Add order updates and delivery progress notifications for customers"
    ],
    github: "https://github.com/mdmahadih673/frostfit",
    backendGithub: "https://github.com/mdmahadih673/frostfit-backend",
    live: "https://frostfit-navy.vercel.app",
    backendLive: "https://frostfit-backend.vercel.app",
    layoutVariant: "editorial-right"
  },
  {
    id: "doctor-tracker",
    number: "09",
    title: "Doctor Tracker",
    tagline: "Better care, one appointment at a time",
    category: "Healthcare Appointment Platform",
    year: "2026",
    image: "/images/project-doctor-tracker.svg",
    overview: "Doctor Tracker is a care coordination portal where doctors publish appointment times, patients book and manage visits, and administrators manage accounts, care team assignments, and appointment approvals. Role aware dashboards keep doctor and patient workspaces separate, with paginated directories and database backed analytics for administrators.",
    technologies: ["Next.js", "React", "TypeScript", "Better Auth", "Express.js", "MongoDB"],
    features: [
      "Email and Google sign in with Patient, Doctor, and Admin roles",
      "Doctor directory and profile management, including specialization and hospital",
      "Publish appointment times, review booking requests, and track approval status",
      "Patient booking history, booking codes, and doctor assignment management",
      "Admin directories with search, filters, pagination, and appointment analytics"
    ],
    challenges: [
      "Sharing Better Auth sessions between the Next.js client and standalone Express API while enforcing role checks",
      "Keeping appointment availability, booking requests, and approval status consistent across patient and doctor workflows",
      "Separating ongoing doctor patient assignments from appointment records and history"
    ],
    futurePlans: [
      "Add automated end to end checks for sign in, appointment publishing, booking, and approval flows",
      "Improve appointment discovery with clearer availability filters and schedule views",
      "Add timely notifications when an appointment request is approved or rejected"
    ],
    github: "https://github.com/mdmahadih673/doctor-tracker-client",
    backendGithub: "https://github.com/mdmahadih673/doctor-tracker-server",
    live: "https://doctor-tracker-client-eight.vercel.app",
    backendLive: "https://doctor-tracker-server-plum-ten.vercel.app",
    layoutVariant: "editorial-left"
  }
];
