/**
 * Central content source for the portfolio.
 *
 * Replace the sample profile, projects, and copy with your own without
 * touching the layout components.
 */

export type SocialIcon = 'github' | 'linkedin' | 'mail'
export type ProjectTone = 'wine' | 'copper' | 'teal' | 'forest'
export type PreviewKind = 'clause' | 'commerce' | 'learning' | 'carbon'
export type ExperienceType = 'Internship' | 'Education' | 'Leadership'

export interface SocialLink {
  label: string
  href: string
  icon: SocialIcon
}

export interface Project {
  id: string
  title: string
  tagline: string
  category: string
  year: string
  metric: string
  metricLabel: string
  tech: string[]
  highlights: string[]
  preview: PreviewKind
  tone: ProjectTone
  previewImage?: string
  liveUrl?: string
  sourceUrl?: string
  caseStudy?: CaseStudy
}

export type CaseStudyDiagramKind = 'platform' | 'pipeline' | 'two-sided'

export interface CaseStudyStep {
  label: string
  detail: string
}

export interface CaseStudyArchitecture {
  kind: CaseStudyDiagramKind
  summary: string
  flow: CaseStudyStep[]
  supporting: CaseStudyStep[]
}

export interface CaseStudyMedia {
  src: string
  alt: string
  caption: string
  width: number
  height: number
  orientation?: 'desktop' | 'mobile'
}

export interface CaseStudy {
  problem: string
  build: string[]
  architecture: CaseStudyArchitecture
  outcome: string[]
  improvements: string[]
  media: CaseStudyMedia[]
  mediaNote?: string
}

export interface Service {
  id: string
  title: string
  description: string
  deliverables: string[]
}

export interface ExperienceItem {
  id: string
  role: string
  organization: string
  period: string
  type: ExperienceType
  summary: string
  highlights: string[]
  result?: string
  liveUrl?: string
}

export interface AboutStat {
  value: string
  label: string
}

export interface Certification {
  title: string
  authority: string
  year: string
}

export interface Achievement {
  title: string
  event: string
  year: string
  description: string
}

export interface Testimonial {
  quote: string
  author: string
  role: string
  context: string
}

export const profile = {
  name: 'Krishna Mahajan',
  firstName: 'Krishna',
  brand: 'Krishna Mahajan',
  role: 'MERN Stack Developer',
  location: 'Remote / open to relocation',
  timezone: 'India Standard Time (UTC+5:30)',
  availability: 'Available for 2026 Internships & Full-Time Roles (Graduating May 2027)',
  expectedGraduation: 'May 2027',
  bio: 'MERN stack developer building web products with React, Node, Express, and MongoDB—plus Python/FastAPI when a product needs AI. I care about clean interfaces, reliable APIs, and shipping things people can actually use.',
  about: [
    "I'm Krishna, a MERN stack developer pursuing my MCA at K J Somaiya Institute of Management (Graduating May 2027). I like turning complex workflows into clear, dependable products—whether that's ClauseGuard, an AI tool for reviewing finance agreements, or The Tamarind Leaf, a live e-commerce platform.",
    "My core stack is React, Node.js, Express, and MongoDB, with TypeScript and Python/FastAPI when a product needs AI or data work. I have also coordinated a college hackathon and represented my institute at VERSION '26, which sharpened how I plan, collaborate, and ship under pressure.",
  ],
  mantra: 'Learn deeply. Build usefully.',
  email: 'krishna.mahajan@somaiya.edu',
  github: 'https://github.com/KiloVMike',
  linkedin: 'https://www.linkedin.com/in/krishna-mahajan-7536612a9/',
  resumeUrl: '/resume.pdf',
} as const

export const socials: SocialLink[] = [
  { label: 'GitHub', href: profile.github, icon: 'github' },
  { label: 'LinkedIn', href: profile.linkedin, icon: 'linkedin' },
  { label: 'Email', href: `mailto:${profile.email}`, icon: 'mail' },
]

export const projects: Project[] = [
  {
    id: 'tamarind-leaf',
    title: 'The Tamarind Leaf',
    tagline:
      "A live commerce platform for handmade women's textiles—handloom and block-print collections, made-to-order pieces, and a storefront built for daily retail.",
    category: 'E-commerce / Flagship',
    year: '2026',
    metric: 'LIVE',
    metricLabel: 'Production store',
    tech: ['React', 'Redux', 'Express', 'MongoDB', 'Razorpay'],
    highlights: [
      'Live storefront, catalog, and checkout',
      'Made-to-order enquiry flow',
      'Order and store operations',
    ],
    preview: 'commerce',
    tone: 'wine',
    previewImage: '/projects/tamarind-home.webp',
    liveUrl: 'https://thetamarindleaf.com/',
    caseStudy: {
      problem:
        'The Tamarind Leaf needed a live storefront for handmade, made-to-order textiles—one that could handle real products, payments, and daily order operations without feeling like a generic template.',
      build: [
        'Built the React storefront and Express/MongoDB APIs for catalog, product, cart, wishlist, and checkout.',
        'Added JWT and Google authentication, Razorpay payments, product variants, coupons, and order workflows.',
        'Built admin tools for products, orders, users, coupons, analytics, notifications, and activity logs.',
        'Integrated Cloudinary/Firebase media and Brevo email, plus validation, rate limiting, and performance work.',
        'Added a made-to-order enquiry flow for custom pieces alongside the core retail catalog.',
      ],
      architecture: {
        kind: 'platform',
        summary:
          'A React storefront talks to an Express API backed by MongoDB; payments, media, and email are handled by focused integrations.',
        flow: [
          { label: 'React storefront', detail: 'Catalog, product, cart, wishlist, checkout' },
          { label: 'Express API', detail: 'Auth, catalog, orders, coupons, admin' },
          { label: 'MongoDB', detail: 'Products, variants, users, orders' },
        ],
        supporting: [
          { label: 'Razorpay', detail: 'Checkout and payments' },
          { label: 'Cloudinary / Firebase', detail: 'Product and media storage' },
          { label: 'Brevo', detail: 'Transactional email' },
        ],
      },
      outcome: [
        'Live in production at thetamarindleaf.com.',
        'Runs a real catalog of 97 pieces with made-to-order flows.',
        'Supports accounts, wishlists, payments, and day-to-day store operations.',
      ],
      improvements: [
        'Add automated tests around checkout and order state transitions.',
        'Serve responsive image variants through a CDN for product photography.',
        'Add product discovery and conversion analytics to guide merchandising.',
      ],
      media: [
        {
          src: '/projects/tamarind-home.webp',
          alt: 'The Tamarind Leaf homepage with an editorial hero',
          caption: 'Storefront — editorial hero and product discovery',
          width: 1440,
          height: 1000,
          orientation: 'desktop',
        },
        {
          src: '/projects/tamarind-shop.webp',
          alt: 'The Tamarind Leaf shop page with product filters and a product grid',
          caption: 'Catalog — filters, sorting, and 97 pieces',
          width: 1440,
          height: 1000,
          orientation: 'desktop',
        },
        {
          src: '/projects/tamarind-shop-mobile.webp',
          alt: 'The Tamarind Leaf shop page on a mobile viewport',
          caption: 'Mobile — responsive catalog and filters',
          width: 390,
          height: 844,
          orientation: 'mobile',
        },
      ],
    },
  },
  {
    id: 'clauseguard',
    title: 'ClauseGuard',
    tagline:
      'A RAG-powered finance agreement analyzer that extracts clauses, flags risky terms, and turns dense contracts into reviewable insight.',
    category: 'AI / Fintech',
    year: '2026',
    metric: 'RAG',
    metricLabel: 'Clause intelligence',
    tech: ['React', 'FastAPI', 'MongoDB', 'ChromaDB', 'OpenAI'],
    highlights: [
      'PDF extraction + document-type detection',
      'RAG chat over ChromaDB embeddings',
      'ML risk scoring with scikit-learn',
    ],
    preview: 'clause',
    tone: 'copper',
    sourceUrl: 'https://github.com/KiloVMike/ClauseGuard',
    caseStudy: {
      problem:
        'Finance agreements are dense, inconsistent, and easy to misread. ClauseGuard turns a PDF into clause-level insight so a reviewer can find the terms that actually matter.',
      build: [
        'Built a PDF pipeline that extracts text and layout with PyMuPDF.',
        'Classified document types and harmful/beneficial clauses with TF-IDF and scikit-learn models.',
        'Scored clauses 0–10 with a Random Forest risk model.',
        'Added semantic retrieval and RAG chat over ChromaDB embeddings (all-MiniLM-L6-v2).',
        'Built an async FastAPI backend and a React review workspace with side-by-side PDF analysis and Recharts.',
      ],
      architecture: {
        kind: 'pipeline',
        summary:
          'A document pipeline feeds a retrieval layer and an ML risk layer; FastAPI orchestrates the analysis and React presents the review.',
        flow: [
          { label: 'PDF upload', detail: 'Agreement upload and validation' },
          { label: 'PyMuPDF', detail: 'Text and layout extraction' },
          { label: 'Embeddings', detail: 'all-MiniLM-L6-v2 (384-d)' },
          { label: 'ChromaDB', detail: 'Vector store for semantic retrieval' },
          { label: 'RAG + ML', detail: 'Chat, clause classification, risk score' },
          { label: 'FastAPI', detail: 'Async API and orchestration' },
          { label: 'React', detail: 'Review workspace and analytics' },
        ],
        supporting: [
          { label: 'TF-IDF + Naive Bayes', detail: 'Document and clause classification' },
          { label: 'TF-IDF + Random Forest', detail: 'Risk scoring (0–10)' },
          { label: 'MongoDB', detail: 'Users, documents, analysis history' },
        ],
      },
      outcome: [
        'Turns a long agreement into clause-level risks and a 0–10 score.',
        'Supports semantic search and chat over the uploaded document.',
        'Includes secure auth and an ML metrics/retrain dashboard.',
      ],
      improvements: [
        'Add a hosted demo with sample agreements.',
        'Improve extraction with layout-aware parsing or OCR for scanned PDFs.',
        'Add evaluation benchmarks and confidence calibration for the risk model.',
      ],
      media: [],
      mediaNote:
        'Real UI screenshots and a live demo are the next step. The interface preview below is illustrative; the pipeline above reflects the shipped implementation.',
    },
  },
  {
    id: 'learnabyte',
    title: 'LearnAByte',
    tagline:
      'A two-sided learning management system with course sales, role-based dashboards, Cloudinary media, and Razorpay checkout.',
    category: 'Edtech / LMS',
    year: '2025',
    metric: 'MERN',
    metricLabel: 'Learning platform',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Razorpay'],
    highlights: [
      'Student and tutor dashboards',
      'Course sales with Razorpay',
      'Cloudinary video and media uploads',
    ],
    preview: 'learning',
    tone: 'teal',
    sourceUrl: 'https://github.com/KiloVMike/LearnAByte',
    caseStudy: {
      problem:
        'Tutors need a simple way to sell courses, and students need a clear path from discovery to purchase to progress—without juggling separate tools.',
      build: [
        'Built a two-sided MERN LMS with separate student and tutor experiences.',
        'Added course creation, Cloudinary video/media uploads, and sales/earnings views for tutors.',
        'Added course discovery, Razorpay checkout, enrollment, and progress tracking for students.',
        'Implemented JWT authentication and role-based access across both sides.',
        'Built REST APIs and a responsive Tailwind interface.',
      ],
      architecture: {
        kind: 'two-sided',
        summary:
          'Students and tutors meet at a shared Express/MongoDB backend, with payments, media, and auth handled by focused services.',
        flow: [
          { label: 'Student', detail: 'Browse, buy, learn, track progress' },
          { label: 'Express API', detail: 'Auth, courses, enrollment, progress' },
          { label: 'Tutor', detail: 'Create courses, upload video, manage sales' },
        ],
        supporting: [
          { label: 'MongoDB', detail: 'Users, courses, enrollments' },
          { label: 'Razorpay', detail: 'Course payments' },
          { label: 'Cloudinary', detail: 'Video and media management' },
          { label: 'JWT', detail: 'Role-based access' },
        ],
      },
      outcome: [
        'One codebase serves both student and tutor workflows.',
        'Course sales, video delivery, and progress tracking live in one product.',
        'Role-based auth keeps each side focused on its own tools.',
      ],
      improvements: [
        'Add a hosted demo with seeded courses and test payments.',
        'Add real-time notifications and cohort discussions.',
        'Add automated tests around enrollment and payment webhooks.',
      ],
      media: [
        {
          src: '/projects/learnabyte-1.jpeg',
          alt: 'LearnAByte student dashboard',
          caption: 'Student dashboard – course listings and enrollment',
          width: 1440,
          height: 1000,
          orientation: 'desktop'
        },
        {
          src: '/projects/learnabyte-2.jpeg',
          alt: 'LearnAByte tutor dashboard',
          caption: 'Tutor dashboard – course creation and earnings',
          width: 1440,
          height: 1000,
          orientation: 'desktop'
        }
      ],
      mediaNote:
        'Real UI screenshots and a demo are the next step. The two-sided flow above reflects the shipped implementation; the interface preview below is illustrative.',
    },
  },
  {
    id: 'carbon-flow',
    title: 'Carbon Flow',
    tagline:
      'An ESG supply-chain emissions analytics platform tracking carbon footprints across multi-tier supplier networks.',
    category: 'ESG / Data Analytics',
    year: '2025',
    metric: 'ESG',
    metricLabel: 'Carbon analytics',
    tech: ['Python', 'Flask', 'Polars', 'React', 'Lucidchart'],
    highlights: [
      'Multi-tier supply chain emissions tracking',
      'Interactive carbon network visualizer',
      'High-performance Polars analytics engine',
    ],
    preview: 'carbon',
    tone: 'forest',
    previewImage: '/projects/carbon-flow-1.jpeg',
    sourceUrl: 'https://github.com/KiloVMike',
    caseStudy: {
      problem:
        'Organizations struggle to map, calculate, and optimize Scope 1–3 carbon emissions across complex, multi-tier supply chain networks.',
      build: [
        'Built a data analytics backend in Python and Flask using Polars for high-performance emissions processing over large datasets.',
        'Designed interactive React network visualizations mapping carbon footprints across supplier tiers.',
        'Added emission insight dashboards and reporting tools for supply chain carbon footprint optimization.',
      ],
      architecture: {
        kind: 'pipeline',
        summary:
          'Supply chain data is ingested and processed using Polars in Flask; calculated carbon metrics flow to a React dashboard for interactive network visualization.',
        flow: [
          { label: 'Data Ingestion', detail: 'CSV / API supply chain emission data' },
          { label: 'Polars Engine', detail: 'Fast Python emissions calculation' },
          { label: 'Flask REST API', detail: 'Aggregated carbon metrics & network endpoints' },
          { label: 'React Dashboard', detail: 'Interactive carbon footprint & network charts' },
        ],
        supporting: [
          { label: 'Python / Flask', detail: 'Data backend' },
          { label: 'Polars', detail: 'Dataframe processing engine' },
          { label: 'React + Lucidchart', detail: 'Network visualizer' },
        ],
      },
      outcome: [
        'Tracks carbon footprints across multi-tier supplier networks.',
        'Provides actionable emission insights for organizational carbon optimization.',
      ],
      improvements: [
        'Add automated API connectors for real-time ERP data integration (SAP / Oracle).',
        'Introduce predictive scenario modeling for supplier carbon reduction strategies.',
      ],
      media: [
        {
          src: '/projects/carbon-flow-1.jpeg',
          alt: 'Carbon Flow overview',
          caption: 'Carbon Flow overview',
          width: 1440,
          height: 1000,
          orientation: 'desktop',
        },
        {
          src: '/projects/carbon-flow-2.jpeg',
          alt: 'Carbon Flow secondary view',
          caption: 'Carbon Flow secondary view',
          width: 1440,
          height: 1000,
          orientation: 'desktop',
        },
      ],
      mediaNote:
        'The architecture and flow above reflect the analytics implementation; the interface preview below is illustrative.',
    },
  },
]

export const experiences: ExperienceItem[] = [
  {
    id: 'tamarind-internship',
    role: 'Full-Stack Developer',
    organization: 'The Tamarind Leaf',
    period: '2026',
    type: 'Internship',
    summary:
      'Shipped and maintained a live commerce platform for handmade textiles, from storefront and payments to daily store operations.',
    highlights: [
      'Built the storefront and APIs with React, Redux Toolkit, Tailwind CSS, Express.js, and MongoDB.',
      'Shipped JWT/Google authentication, Razorpay payments, product variants, cart, wishlist, coupons, and order workflows.',
      'Built admin tooling for products, orders, users, coupons, analytics, notifications, and activity logs.',
      'Integrated Cloudinary/Firebase media, Brevo email, API security, rate limiting, and performance optimizations.',
    ],
    liveUrl: 'https://thetamarindleaf.com/',
  },
  {
    id: 'hackathon-lead',
    role: 'Icon Coordinator, Hackathon',
    organization: 'MCA Flagship Event',
    period: '2026',
    type: 'Leadership',
    summary:
      'Organized and hosted the hackathon end-to-end, from planning and coordination to execution.',
    highlights: [
      'Designed problem statements around practical, real-world challenges.',
      'Coordinated participants, judging, and event operations.',
    ],
  },
  {
    id: 'mca',
    role: 'Master of Computer Applications (MCA)',
    organization: 'K J Somaiya Institute of Management, Mumbai',
    period: '2025 — 2027',
    type: 'Education',
    summary: "Computer science master's, currently in progress.",
    highlights: [],
    result: '8.53',
  },
  {
    id: 'bsc',
    role: 'B.Sc. Computer Science',
    organization: 'Smt. Chandibai Himathmal Mansukhani College, Mumbai University',
    period: '2022 — 2025',
    type: 'Education',
    summary: 'Bachelor of Science in Computer Science.',
    highlights: [],
    result: '6.9',
  },
]

export const services: Service[] = [
  {
    id: 'mern-product-builds',
    title: 'MERN product builds',
    description:
      'I take an idea from interface to API and ship a working product with the details thought through.',
    deliverables: ['Product scoping', 'React interfaces', 'Node + Express APIs'],
  },
  {
    id: 'react-interfaces',
    title: 'React interfaces',
    description:
      'Responsive, accessible React interfaces with clean component structure and thoughtful motion.',
    deliverables: ['Component systems', 'Responsive layouts', 'Accessibility'],
  },
  {
    id: 'node-apis',
    title: 'Node & APIs',
    description:
      'REST APIs, MongoDB data models, authentication, payments, and integrations that hold up in production.',
    deliverables: ['REST APIs', 'MongoDB models', 'Auth & payments'],
  },
  {
    id: 'ai-data-features',
    title: 'AI & data features',
    description:
      'Practical RAG, machine learning, and analytics features built with Python, FastAPI, and modern APIs.',
    deliverables: ['RAG pipelines', 'Python / FastAPI', 'Insight dashboards'],
  },
]

export const aboutStats: AboutStat[] = [
  { value: '8.53', label: 'MCA result' },
  { value: '4', label: 'Projects built' },
  { value: '7', label: 'Certifications' },
]

export const certifications: Certification[] = [
  { title: 'Supervised Machine Learning: Regression', authority: 'IBM (Coursera)', year: '2026' },
  { title: 'Supervised Machine Learning: Classification', authority: 'IBM (Coursera)', year: '2026' },
  { title: 'Software Testing, Deployment, & Maintenance', authority: 'IBM (Coursera)', year: '2026' },
  { title: 'Digital Maturity Diagnostic Framework', authority: 'CII (DxEdge)', year: '2026' },
  { title: 'Algorithms for Searching, Sorting, & Indexing', authority: 'CU Boulder (Coursera)', year: '2025' },
  { title: 'Fundamentals of Java Programming', authority: 'Board Infinity (Coursera)', year: '2025' },
  { title: 'Generative AI Foundations', authority: 'Microsoft (UpGrad)', year: '2025' },
]

export const achievements: Achievement[] = [
  {
    title: 'Paytm AI Hackathon',
    event: 'National Hackathon',
    year: '2026',
    description: 'Developed an MVP featuring AI concepts later reflected in Paytm product upgrades.',
  },
  {
    title: "VERSION '26 Representative",
    event: 'National Technical Symposium',
    year: '2026',
    description: 'Represented institute across technical competitions and collaborative challenges.',
  },
]

export const testimonials: Testimonial[] = [
  {
    quote:
      'Krishna took complete ownership of our React & Express storefront—building product variants, made-to-order enquiries, and payment workflows that elevated our online store.',
    author: 'Store Operations Supervisor',
    role: 'E-Commerce Management',
    context: 'The Tamarind Leaf',
  },
  {
    quote:
      'As Icon Coordinator, Krishna directed our flagship hackathon end-to-end—designing practical problem statements and coordinating logistics for all participating teams.',
    author: 'Faculty Event Lead',
    role: 'MCA Department',
    context: 'Flagship College Hackathon 2026',
  },
]

export const marqueeItems = [
  'MongoDB',
  'Express.js',
  'React',
  'Node.js',
  'TypeScript',
  'REST APIs',
  'AI / RAG',
  'Tailwind CSS',
] as const

export const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Capabilities', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const

export const sectionIds = ['home', 'work', 'experience', 'services', 'about', 'contact'] as const
