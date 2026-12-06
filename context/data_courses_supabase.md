INSERT INTO public.courses (
  id,
  title,
  description,
  image,
  slug,
  rating,
  "reviewCount",
  featured,
  curriculum
)
SELECT
  (ROW_NUMBER() OVER ())::int8 AS id,
  item->>'title',
  item->>'description',
  item->>'image',
  item->>'slug',
  (item->>'rating')::float8,
  COALESCE((item->>'review_count')::int8, (item->>'reviewCount')::int8),
  (item->>'featured')::bool,
  item->'curriculum'
FROM jsonb_array_elements($json$
[
  {
    "id": "frontend-developer-with-reactjs-001",
    "title": "Frontend Developer with React.js",
    "description": "Master modern component architecture, Hooks, state management, and API integration to build fast, responsive user interfaces.",
    "image": "/assets/images/courses/frontend-reactjs.png",
    "slug": "frontend-developer-with-reactjs",
    "rating": 4.9,
    "reviewCount": 238,
    "featured": true,
    "curriculum": {
      "totalSections": 2,
      "totalLessons": 8,
      "totalDuration": "2h 45m",
      "sections": [
        {
          "id": "sec-1",
          "title": "React Fundamentals & Component Architecture",
          "lessonCount": 4,
          "duration": "1h 15m",
          "lessons": [
            { "id": "les-1", "title": "Introduction to the React Ecosystem & Vite Setup", "duration": "08:30", "isPreview": true },
            { "id": "les-2", "title": "JSX, Props & Component Composition", "duration": "19:15", "isPreview": true },
            { "id": "les-3", "title": "State & Event Handling with useState", "duration": "22:40", "isPreview": false },
            { "id": "les-4", "title": "Lifecycle & Side Effects with useEffect", "duration": "24:35", "isPreview": false }
          ]
        },
        {
          "id": "sec-2",
          "title": "Routing, Data Fetching & Scalable State",
          "lessonCount": 4,
          "duration": "1h 30m",
          "lessons": [
            { "id": "les-5", "title": "Modern Styling with Tailwind CSS", "duration": "18:20", "isPreview": false },
            { "id": "les-6", "title": "Client-Side Routing with React Router", "duration": "22:10", "isPreview": false },
            { "id": "les-7", "title": "REST API Integration & Data Fetching", "duration": "26:15", "isPreview": false },
            { "id": "les-8", "title": "Global State Management & Deployment", "duration": "23:15", "isPreview": false }
          ]
        }
      ]
    }
  },
  {
    "id": "full-stack-javascript-mern-002",
    "title": "Full-Stack JavaScript MERN Bootcamp",
    "description": "Build end-to-end web applications from scratch using MongoDB, Express.js, React, and Node.js with JWT authentication.",
    "image": "/assets/images/courses/fullstack-mern.png",
    "slug": "full-stack-javascript-mern",
    "rating": 4.8,
    "reviewCount": 194,
    "featured": true,
    "curriculum": {
      "totalSections": 2,
      "totalLessons": 8,
      "totalDuration": "3h 20m",
      "sections": [
        {
          "id": "sec-1",
          "title": "RESTful API Backend with Node.js, Express & MongoDB",
          "lessonCount": 4,
          "duration": "1h 45m",
          "lessons": [
            { "id": "les-1", "title": "MERN Architecture & Express Server Setup", "duration": "12:10", "isPreview": true },
            { "id": "les-2", "title": "Schemas & CRUD Operations with Mongoose", "duration": "28:40", "isPreview": true },
            { "id": "les-3", "title": "JWT-Based Authentication & Authorization", "duration": "32:25", "isPreview": false },
            { "id": "les-4", "title": "Request Validation & Error Handling Middleware", "duration": "31:45", "isPreview": false }
          ]
        },
        {
          "id": "sec-2",
          "title": "React Frontend Integration & Full-Stack Deployment",
          "lessonCount": 4,
          "duration": "1h 35m",
          "lessons": [
            { "id": "les-5", "title": "Connecting a React Client to an Express API", "duration": "22:15", "isPreview": false },
            { "id": "les-6", "title": "Protected Routes & Client Token Management", "duration": "24:50", "isPreview": false },
            { "id": "les-7", "title": "File Uploads & Database Query Optimization", "duration": "25:10", "isPreview": false },
            { "id": "les-8", "title": "Environment Variables & Production Deployment", "duration": "22:45", "isPreview": false }
          ]
        }
      ]
    }
  },
  {
    "id": "full-stack-nextjs-laravel-003",
    "title": "Full-Stack Next.js & Laravel Development",
    "description": "Combine Next.js frontend performance with Laravel REST API backend, Sanctum authentication, and relational database design.",
    "image": "/assets/images/courses/fullstack-nextjs-laravel.png",
    "slug": "full-stack-nextjs-laravel",
    "rating": 4.9,
    "reviewCount": 162,
    "featured": true,
    "curriculum": {
      "totalSections": 2,
      "totalLessons": 8,
      "totalDuration": "3h 10m",
      "sections": [
        {
          "id": "sec-1",
          "title": "Backend API & Database with Laravel",
          "lessonCount": 4,
          "duration": "1h 40m",
          "lessons": [
            { "id": "les-1", "title": "Laravel API Setup, Migrations & Eloquent ORM", "duration": "14:20", "isPreview": true },
            { "id": "les-2", "title": "Database Relations & API Resource Formatting", "duration": "27:30", "isPreview": true },
            { "id": "les-3", "title": "SPA & Token Authentication with Laravel Sanctum", "duration": "31:10", "isPreview": false },
            { "id": "les-4", "title": "Role Permissions, Pagination & API Filtering", "duration": "27:00", "isPreview": false }
          ]
        },
        {
          "id": "sec-2",
          "title": "Modern Frontend with Next.js App Router",
          "lessonCount": 4,
          "duration": "1h 30m",
          "lessons": [
            { "id": "les-5", "title": "Next.js App Router Architecture & Server Components", "duration": "21:45", "isPreview": false },
            { "id": "les-6", "title": "Consuming Laravel APIs, Caching & Revalidation", "duration": "24:15", "isPreview": false },
            { "id": "les-7", "title": "Form Handling, Validation & Data Mutations", "duration": "23:30", "isPreview": false },
            { "id": "les-8", "title": "CORS Configuration & Split Deployment", "duration": "20:30", "isPreview": false }
          ]
        }
      ]
    }
  },
  {
    "id": "ui-ux-design-systems-figma-004",
    "title": "UI/UX Design & Design Systems with Figma",
    "description": "Learn user flow mapping, wireframing, interactive prototyping, and scalable design systems in Figma ready for developer handoff.",
    "image": "/assets/images/courses/ui-ux-design-figma.png",
    "slug": "ui-ux-design-systems-figma",
    "rating": 4.8,
    "reviewCount": 147,
    "featured": true,
    "curriculum": {
      "totalSections": 2,
      "totalLessons": 7,
      "totalDuration": "2h 15m",
      "sections": [
        {
          "id": "sec-1",
          "title": "UX Thinking, Wireframing & Visual Hierarchy",
          "lessonCount": 3,
          "duration": "1h 00m",
          "lessons": [
            { "id": "les-1", "title": "UX Fundamentals & Mapping User Flows", "duration": "15:20", "isPreview": true },
            { "id": "les-2", "title": "Low-Fidelity Wireframing & Layout Grids", "duration": "22:10", "isPreview": true },
            { "id": "les-3", "title": "Typography, Color & Accessible Contrast", "duration": "22:30", "isPreview": false }
          ]
        },
        {
          "id": "sec-2",
          "title": "Component Libraries, Prototyping & Handoff",
          "lessonCount": 4,
          "duration": "1h 15m",
          "lessons": [
            { "id": "les-4", "title": "Auto Layout & Responsive Frames in Figma", "duration": "19:40", "isPreview": false },
            { "id": "les-5", "title": "Building Design Tokens & Component Variants", "duration": "21:20", "isPreview": false },
            { "id": "les-6", "title": "Interactive Prototyping & Micro-Interactions", "duration": "18:30", "isPreview": false },
            { "id": "les-7", "title": "Documentation & Clean Developer Handoff", "duration": "15:30", "isPreview": false }
          ]
        }
      ]
    }
  },
  {
    "id": "typescript-for-modern-web-005",
    "title": "TypeScript for Modern Web Applications",
    "description": "Write safer, maintainable JavaScript using static typing, generics, utility types, and strict type patterns in React projects.",
    "image": "/assets/images/courses/typescript-modern-web.png",
    "slug": "typescript-for-modern-web",
    "rating": 4.9,
    "reviewCount": 132,
    "featured": false,
    "curriculum": {
      "totalSections": 2,
      "totalLessons": 7,
      "totalDuration": "2h 10m",
      "sections": [
        {
          "id": "sec-1",
          "title": "Type System, Interfaces & Type Narrowing",
          "lessonCount": 4,
          "duration": "1h 10m",
          "lessons": [
            { "id": "les-1", "title": "TypeScript Setup & tsconfig.json Configuration", "duration": "11:20", "isPreview": true },
            { "id": "les-2", "title": "Primitives, Unions, Intersections & Type Aliases", "duration": "19:40", "isPreview": true },
            { "id": "les-3", "title": "Interfaces vs Types & Safe Type Narrowing", "duration": "20:10", "isPreview": false },
            { "id": "les-4", "title": "Typing Functions, Events & Async Promises", "duration": "18:50", "isPreview": false }
          ]
        },
        {
          "id": "sec-2",
          "title": "Generics & TypeScript in the React Ecosystem",
          "lessonCount": 3,
          "duration": "1h 00m",
          "lessons": [
            { "id": "les-5", "title": "Generic Types, Constraints & Utility Types", "duration": "21:30", "isPreview": false },
            { "id": "les-6", "title": "Typing Props, Context & Custom Hooks in React", "duration": "20:15", "isPreview": false },
            { "id": "les-7", "title": "Validating API Responses & Avoiding Any", "duration": "18:15", "isPreview": false }
          ]
        }
      ]
    }
  },
  {
    "id": "nextjs-app-router-mastery-006",
    "title": "Next.js App Router & Full-Stack SSR",
    "description": "Build SEO-friendly, high-speed web apps using Server Components, Server Actions, streaming UI, and route handlers.",
    "image": "/assets/images/courses/nextjs-app-router.png",
    "slug": "nextjs-app-router-mastery",
    "rating": 4.8,
    "reviewCount": 176,
    "featured": false,
    "curriculum": {
      "totalSections": 2,
      "totalLessons": 7,
      "totalDuration": "2h 30m",
      "sections": [
        {
          "id": "sec-1",
          "title": "Routing, Layouts & Server vs. Client Components",
          "lessonCount": 4,
          "duration": "1h 20m",
          "lessons": [
            { "id": "les-1", "title": "App Router Folder Structure & Nested Layouts", "duration": "16:10", "isPreview": true },
            { "id": "les-2", "title": "When to Use Server vs. Client Components", "duration": "22:45", "isPreview": true },
            { "id": "les-3", "title": "Dynamic Routes, Search Params & Metadata API", "duration": "21:05", "isPreview": false },
            { "id": "les-4", "title": "Loading UI, Error Boundaries & Suspense", "duration": "20:00", "isPreview": false }
          ]
        },
        {
          "id": "sec-2",
          "title": "Data Fetching, Server Actions & Caching",
          "lessonCount": 3,
          "duration": "1h 10m",
          "lessons": [
            { "id": "les-5", "title": "Data Fetching & Caching Strategies in Next.js", "duration": "24:20", "isPreview": false },
            { "id": "les-6", "title": "Data Mutations with Server Actions & Revalidation", "duration": "25:10", "isPreview": false },
            { "id": "les-7", "title": "Route Handlers & Deploying to Vercel", "duration": "20:30", "isPreview": false }
          ]
        }
      ]
    }
  },
  {
    "id": "tailwind-css-responsive-ui-007",
    "title": "Tailwind CSS & Responsive UI Engineering",
    "description": "Craft clean, consistent, and responsive interfaces rapidly using utility-first styling, custom themes, and accessible patterns.",
    "image": "/assets/images/courses/tailwind-responsive-ui.png",
    "slug": "tailwind-css-responsive-ui",
    "rating": 4.7,
    "reviewCount": 119,
    "featured": false,
    "curriculum": {
      "totalSections": 2,
      "totalLessons": 6,
      "totalDuration": "1h 50m",
      "sections": [
        {
          "id": "sec-1",
          "title": "Utility-First Mindset, Flexbox & CSS Grid",
          "lessonCount": 3,
          "duration": "0h 55m",
          "lessons": [
            { "id": "les-1", "title": "Tailwind CSS Setup & Utility-First Principles", "duration": "12:15", "isPreview": true },
            { "id": "les-2", "title": "Responsive Breakpoints, Flexbox & Grid Layouts", "duration": "22:30", "isPreview": true },
            { "id": "les-3", "title": "Spacing, Typography, Colors & State Variants", "duration": "20:15", "isPreview": false }
          ]
        },
        {
          "id": "sec-2",
          "title": "Custom Themes, Dark Mode & Reusable Components",
          "lessonCount": 3,
          "duration": "0h 55m",
          "lessons": [
            { "id": "les-4", "title": "Customizing Themes, Fonts & Design Tokens", "duration": "18:40", "isPreview": false },
            { "id": "les-5", "title": "Implementing Dark Mode & Smooth Transitions", "duration": "17:20", "isPreview": false },
            { "id": "les-6", "title": "Structuring Maintainable & Scalable UI Components", "duration": "19:00", "isPreview": false }
          ]
        }
      ]
    }
  },
  {
    "id": "nodejs-express-rest-api-008",
    "title": "Backend API Engineering with Node.js & Express",
    "description": "Design scalable RESTful APIs with clean layered architecture, input validation, authentication, error handling, and logging.",
    "image": "/assets/images/courses/nodejs-express-api.png",
    "slug": "nodejs-express-rest-api",
    "rating": 4.8,
    "reviewCount": 154,
    "featured": false,
    "curriculum": {
      "totalSections": 2,
      "totalLessons": 7,
      "totalDuration": "2h 25m",
      "sections": [
        {
          "id": "sec-1",
          "title": "Express Fundamentals, Routing & Middleware",
          "lessonCount": 4,
          "duration": "1h 15m",
          "lessons": [
            { "id": "les-1", "title": "Node.js Event Loop & Express Project Structure", "duration": "14:10", "isPreview": true },
            { "id": "les-2", "title": "RESTful Routing, HTTP Status Codes & Query Params", "duration": "20:25", "isPreview": true },
            { "id": "les-3", "title": "Custom Middleware, CORS & Security Headers", "duration": "19:45", "isPreview": false },
            { "id": "les-4", "title": "Centralized Error Handling & Request Validation", "duration": "20:40", "isPreview": false }
          ]
        },
        {
          "id": "sec-2",
          "title": "Authentication, Pagination & Endpoint Testing",
          "lessonCount": 3,
          "duration": "1h 10m",
          "lessons": [
            { "id": "les-5", "title": "Password Hashing & JWT-Based Authentication", "duration": "25:15", "isPreview": false },
            { "id": "les-6", "title": "Pagination, Filtering, Sorting & Rate Limiting", "duration": "23:30", "isPreview": false },
            { "id": "les-7", "title": "Testing API Endpoints & Production Readiness", "duration": "21:15", "isPreview": false }
          ]
        }
      ]
    }
  },
  {
    "id": "postgresql-prisma-database-design-009",
    "title": "Relational Database & Prisma ORM with PostgreSQL",
    "description": "Model normalized relational schemas, write clean migrations, optimize queries, and handle transactions with PostgreSQL and Prisma.",
    "image": "/assets/images/courses/postgresql-prisma-db.png",
    "slug": "postgresql-prisma-database-design",
    "rating": 4.9,
    "reviewCount": 108,
    "featured": false,
    "curriculum": {
      "totalSections": 2,
      "totalLessons": 6,
      "totalDuration": "2h 05m",
      "sections": [
        {
          "id": "sec-1",
          "title": "Relational Schema Design & PostgreSQL Basics",
          "lessonCount": 3,
          "duration": "1h 00m",
          "lessons": [
            { "id": "les-1", "title": "Database Normalization & One-to-Many / Many-to-Many Relations", "duration": "21:10", "isPreview": true },
            { "id": "les-2", "title": "Primary Keys, Foreign Keys, Indexes & Constraints", "duration": "20:20", "isPreview": true },
            { "id": "les-3", "title": "Core SQL Queries, Joins & Aggregations in PostgreSQL", "duration": "18:30", "isPreview": false }
          ]
        },
        {
          "id": "sec-2",
          "title": "Prisma Schema, Migrations & Query Optimization",
          "lessonCount": 3,
          "duration": "1h 05m",
          "lessons": [
            { "id": "les-4", "title": "Prisma ORM Setup, Schema & Database Migrations", "duration": "20:15", "isPreview": false },
            { "id": "les-5", "title": "Relational CRUD, Filtering & Nested Includes", "duration": "23:40", "isPreview": false },
            { "id": "les-6", "title": "Database Transactions, Seeding & Query Performance", "duration": "21:05", "isPreview": false }
          ]
        }
      ]
    }
  },
  {
    "id": "python-data-analysis-fundamentals-010",
    "title": "Python for Data Analysis & Visualization",
    "description": "Clean messy datasets, perform exploratory data analysis with pandas and NumPy, and create clear charts with Matplotlib.",
    "image": "/assets/images/courses/python-data-analysis.png",
    "slug": "python-data-analysis-fundamentals",
    "rating": 4.8,
    "reviewCount": 189,
    "featured": false,
    "curriculum": {
      "totalSections": 2,
      "totalLessons": 7,
      "totalDuration": "2h 20m",
      "sections": [
        {
          "id": "sec-1",
          "title": "Python Core, NumPy & pandas Data Manipulation",
          "lessonCount": 4,
          "duration": "1h 15m",
          "lessons": [
            { "id": "les-1", "title": "Python Data Structures & NumPy Array Basics", "duration": "15:30", "isPreview": true },
            { "id": "les-2", "title": "Reading CSV/Excel Files & Inspecting pandas DataFrames", "duration": "19:45", "isPreview": true },
            { "id": "les-3", "title": "Cleaning Missing Values, Duplicates & Data Types", "duration": "21:15", "isPreview": false },
            { "id": "les-4", "title": "Filtering, GroupBy, Merges & Pivot Summaries", "duration": "18:30", "isPreview": false }
          ]
        },
        {
          "id": "sec-2",
          "title": "Exploratory Data Analysis & Data Visualization",
          "lessonCount": 3,
          "duration": "1h 05m",
          "lessons": [
            { "id": "les-5", "title": "Spotting Patterns & Trends in Real-World Datasets", "duration": "20:40", "isPreview": false },
            { "id": "les-6", "title": "Creating Bar, Line, Scatter & Distribution Charts", "duration": "23:10", "isPreview": false },
            { "id": "les-7", "title": "Structuring Insights & Data Findings Summaries", "duration": "21:10", "isPreview": false }
          ]
        }
      ]
    }
  },
  {
    "id": "sql-business-intelligence-analytics-011",
    "title": "SQL & Business Intelligence Analytics",
    "description": "Turn raw transactional tables into actionable business metrics using CTEs, window functions, aggregations, and BI dashboards.",
    "image": "/assets/images/courses/sql-bi-analytics.png",
    "slug": "sql-business-intelligence-analytics",
    "rating": 4.7,
    "reviewCount": 126,
    "featured": false,
    "curriculum": {
      "totalSections": 2,
      "totalLessons": 6,
      "totalDuration": "1h 55m",
      "sections": [
        {
          "id": "sec-1",
          "title": "Core SQL Queries, Joins & Metric Aggregations",
          "lessonCount": 3,
          "duration": "0h 55m",
          "lessons": [
            { "id": "les-1", "title": "SELECT, WHERE, CASE WHEN & Business Aggregations", "duration": "16:20", "isPreview": true },
            { "id": "les-2", "title": "INNER, LEFT & SELF JOINs Across Transaction Tables", "duration": "20:15", "isPreview": true },
            { "id": "les-3", "title": "GROUP BY, HAVING & Basic Retention Metrics", "duration": "18:25", "isPreview": false }
          ]
        },
        {
          "id": "sec-2",
          "title": "CTEs, Window Functions & BI Dashboards",
          "lessonCount": 3,
          "duration": "1h 00m",
          "lessons": [
            { "id": "les-4", "title": "Common Table Expressions (CTEs) for Clean Queries", "duration": "18:40", "isPreview": false },
            { "id": "les-5", "title": "Window Functions: ROW_NUMBER, RANK & Running Totals", "duration": "22:30", "isPreview": false },
            { "id": "les-6", "title": "Designing KPIs & BI Dashboard Visualizations", "duration": "18:50", "isPreview": false }
          ]
        }
      ]
    }
  },
  {
    "id": "product-management-agile-discovery-012",
    "title": "Digital Product Management & Agile Delivery",
    "description": "Learn problem discovery, user interviews, PRD writing, roadmap prioritization, and sprint collaboration with engineering teams.",
    "image": "/assets/images/courses/product-management-agile.png",
    "slug": "product-management-agile-discovery",
    "rating": 4.8,
    "reviewCount": 141,
    "featured": false,
    "curriculum": {
      "totalSections": 2,
      "totalLessons": 6,
      "totalDuration": "2h 00m",
      "sections": [
        {
          "id": "sec-1",
          "title": "Product Discovery, User Needs & Prioritization",
          "lessonCount": 3,
          "duration": "1h 00m",
          "lessons": [
            { "id": "les-1", "title": "Validating User Problems & Opportunity Solution Trees", "duration": "19:10", "isPreview": true },
            { "id": "les-2", "title": "Building User Personas, Journeys & Success Metrics", "duration": "21:20", "isPreview": true },
            { "id": "les-3", "title": "Feature Prioritization (RICE / MoSCoW) & Product Roadmaps", "duration": "19:30", "isPreview": false }
          ]
        },
        {
          "id": "sec-2",
          "title": "PRDs, Acceptance Criteria & Agile Execution",
          "lessonCount": 3,
          "duration": "1h 00m",
          "lessons": [
            { "id": "les-4", "title": "Writing Clear PRDs & Measurable Acceptance Criteria", "duration": "22:00", "isPreview": false },
            { "id": "les-5", "title": "Daily Collaboration with UI/UX & Engineers", "duration": "18:40", "isPreview": false },
            { "id": "les-6", "title": "Sprint Planning, Reviews & Release Evaluation", "duration": "19:20", "isPreview": false }
          ]
        }
      ]
    }
  },
  {
    "id": "git-github-ci-cd-workflows-013",
    "title": "Git, GitHub & Modern Developer Workflows",
    "description": "Master branching strategies, clean commit history, pull request reviews, conflict resolution, and automated CI checks.",
    "image": "/assets/images/courses/git-github-workflows.png",
    "slug": "git-github-ci-cd-workflows",
    "rating": 4.9,
    "reviewCount": 168,
    "featured": false,
    "curriculum": {
      "totalSections": 2,
      "totalLessons": 6,
      "totalDuration": "1h 45m",
      "sections": [
        {
          "id": "sec-1",
          "title": "Branching, Commit Conventions & Merge Conflicts",
          "lessonCount": 3,
          "duration": "0h 50m",
          "lessons": [
            { "id": "les-1", "title": "Git Workflow Basics, Staging & Conventional Commits", "duration": "14:30", "isPreview": true },
            { "id": "les-2", "title": "Feature Branching, Checkout, Switch & Stash", "duration": "17:40", "isPreview": true },
            { "id": "les-3", "title": "Resolving Merge Conflicts & Rebasing Safely", "duration": "17:50", "isPreview": false }
          ]
        },
        {
          "id": "sec-2",
          "title": "Pull Requests, Code Reviews & GitHub Actions",
          "lessonCount": 3,
          "duration": "0h 55m",
          "lessons": [
            { "id": "les-4", "title": "Creating Clean Pull Requests & Effective Code Reviews", "duration": "18:10", "isPreview": false },
            { "id": "les-5", "title": "Tidying Commit History & Release Tagging", "duration": "16:20", "isPreview": false },
            { "id": "les-6", "title": "Automating Lint & Build Checks with GitHub Actions", "duration": "20:30", "isPreview": false }
          ]
        }
      ]
    }
  },
  {
    "id": "docker-containerization-for-devs-014",
    "title": "Docker & Containerization for Web Developers",
    "description": "Package frontend, backend, and database services into reproducible containers using Dockerfiles and Docker Compose.",
    "image": "/assets/images/courses/docker-containerization.png",
    "slug": "docker-containerization-for-devs",
    "rating": 4.8,
    "reviewCount": 113,
    "featured": false,
    "curriculum": {
      "totalSections": 2,
      "totalLessons": 6,
      "totalDuration": "2h 00m",
      "sections": [
        {
          "id": "sec-1",
          "title": "Images, Containers, Volumes & Dockerfiles",
          "lessonCount": 3,
          "duration": "1h 00m",
          "lessons": [
            { "id": "les-1", "title": "Containers vs. VMs & Essential Docker Commands", "duration": "17:15", "isPreview": true },
            { "id": "les-2", "title": "Writing Efficient Dockerfiles & Multi-Stage Builds", "duration": "22:30", "isPreview": true },
            { "id": "les-3", "title": "Managing Volumes, Port Mappings & Env Variables", "duration": "20:15", "isPreview": false }
          ]
        },
        {
          "id": "sec-2",
          "title": "Multi-Service Apps with Docker Compose",
          "lessonCount": 3,
          "duration": "1h 00m",
          "lessons": [
            { "id": "les-4", "title": "Writing docker-compose.yml for App & Database", "duration": "21:40", "isPreview": false },
            { "id": "les-5", "title": "Container Networking & Service Healthchecks", "duration": "19:20", "isPreview": false },
            { "id": "les-6", "title": "Debugging Container Logs & Local Dev Tips", "duration": "19:00", "isPreview": false }
          ]
        }
      ]
    }
  },
  {
    "id": "responsive-web-design-accessibility-015",
    "title": "Semantic HTML, CSS Architecture & Web Accessibility",
    "description": "Build inclusive, keyboard-friendly, and maintainable web layouts following semantic HTML, ARIA basics, and WCAG principles.",
    "image": "/assets/images/courses/web-accessibility-a11y.png",
    "slug": "responsive-web-design-accessibility",
    "rating": 4.7,
    "reviewCount": 96,
    "featured": false,
    "curriculum": {
      "totalSections": 2,
      "totalLessons": 5,
      "totalDuration": "1h 35m",
      "sections": [
        {
          "id": "sec-1",
          "title": "Semantic HTML & Meaningful Document Structure",
          "lessonCount": 2,
          "duration": "0h 35m",
          "lessons": [
            { "id": "les-1", "title": "HTML5 Landmarks, Heading Hierarchy & Form Labels", "duration": "18:10", "isPreview": true },
            { "id": "les-2", "title": "Avoiding Div Soup & Improving Basic SEO", "duration": "16:50", "isPreview": true }
          ]
        },
        {
          "id": "sec-2",
          "title": "Focus Management, Contrast & UI Accessibility",
          "lessonCount": 3,
          "duration": "1h 00m",
          "lessons": [
            { "id": "les-3", "title": "Keyboard Navigation, Focus Rings & Skip Links", "duration": "20:20", "isPreview": false },
            { "id": "les-4", "title": "Color Contrast, Alt Text & Purposeful ARIA Attributes", "duration": "21:10", "isPreview": false },
            { "id": "les-5", "title": "Accessibility Audits with Browser DevTools", "duration": "18:30", "isPreview": false }
          ]
        }
      ]
    }
  },
  {
    "id": "state-management-data-fetching-react-016",
    "title": "State Management & Server State in React",
    "description": "Compare local, global, and server state patterns in React to avoid prop drilling, race conditions, and unnecessary re-renders.",
    "image": "/assets/images/courses/react-state-fetching.png",
    "slug": "state-management-data-fetching-react",
    "rating": 4.8,
    "reviewCount": 129,
    "featured": false,
    "curriculum": {
      "totalSections": 2,
      "totalLessons": 6,
      "totalDuration": "1h 55m",
      "sections": [
        {
          "id": "sec-1",
          "title": "Lifting State, Context & Lightweight Global Stores",
          "lessonCount": 3,
          "duration": "0h 55m",
          "lessons": [
            { "id": "les-1", "title": "Deciding Between Local, URL & Global State", "duration": "16:40", "isPreview": true },
            { "id": "les-2", "title": "When to Use Context API vs. a Global Store", "duration": "19:20", "isPreview": true },
            { "id": "les-3", "title": "Writing Selectors & Preventing Excess Re-Renders", "duration": "19:00", "isPreview": false }
          ]
        },
        {
          "id": "sec-2",
          "title": "Async Fetching, AbortController & Cache State",
          "lessonCount": 3,
          "duration": "1h 00m",
          "lessons": [
            { "id": "les-4", "title": "Handling Loading, Error, Empty States & Retries", "duration": "20:15", "isPreview": false },
            { "id": "les-5", "title": "Canceling Stale Requests with AbortController", "duration": "19:30", "isPreview": false },
            { "id": "les-6", "title": "Syncing Pagination, Search & Filter State", "duration": "20:15", "isPreview": false }
          ]
        }
      ]
    }
  },
  {
    "id": "mobile-ui-ux-prototyping-017",
    "title": "Mobile App UI/UX & Interactive Prototyping",
    "description": "Design intuitive iOS and Android interfaces with thumb-friendly navigation, consistent spacing, and realistic flow prototypes.",
    "image": "/assets/images/courses/mobile-ui-ux-prototyping.png",
    "slug": "mobile-ui-ux-prototyping",
    "rating": 4.8,
    "reviewCount": 112,
    "featured": false,
    "curriculum": {
      "totalSections": 2,
      "totalLessons": 6,
      "totalDuration": "1h 50m",
      "sections": [
        {
          "id": "sec-1",
          "title": "Mobile Ergonomics, Navigation & Components",
          "lessonCount": 3,
          "duration": "0h 55m",
          "lessons": [
            { "id": "les-1", "title": "Mobile Design Principles, Safe Areas & Touch Targets", "duration": "17:10", "isPreview": true },
            { "id": "les-2", "title": "Bottom Navigation, Tab Bars, Modals & Bottom Sheets", "duration": "20:20", "isPreview": true },
            { "id": "les-3", "title": "Mobile Form Design & User Status Feedback", "duration": "17:30", "isPreview": false }
          ]
        },
        {
          "id": "sec-2",
          "title": "Interactive Prototypes & User Flow Testing",
          "lessonCount": 3,
          "duration": "0h 55m",
          "lessons": [
            { "id": "les-4", "title": "Connecting Screens & Transitions Across Flows", "duration": "18:15", "isPreview": false },
            { "id": "les-5", "title": "Simulating Input States & Scroll Behavior", "duration": "18:45", "isPreview": false },
            { "id": "les-6", "title": "Usability Reviews & Rapid Design Iteration", "duration": "18:00", "isPreview": false }
          ]
        }
      ]
    }
  },
  {
    "id": "prompt-engineering-ai-assisted-dev-018",
    "title": "AI-Assisted Development & Practical Prompting",
    "description": "Accelerate coding, debugging, refactoring, and UI prototyping with structured prompts while keeping full code ownership and review.",
    "image": "/assets/images/courses/ai-assisted-development.png",
    "slug": "prompt-engineering-ai-assisted-dev",
    "rating": 4.9,
    "reviewCount": 205,
    "featured": false,
    "curriculum": {
      "totalSections": 2,
      "totalLessons": 6,
      "totalDuration": "1h 40m",
      "sections": [
        {
          "id": "sec-1",
          "title": "Clear Context, Task Specs & Prompt Iteration",
          "lessonCount": 3,
          "duration": "0h 50m",
          "lessons": [
            { "id": "les-1", "title": "Framing Stack Context, Goals & Clear Constraints", "duration": "16:20", "isPreview": true },
            { "id": "les-2", "title": "Breaking Large Features into Measurable Steps", "duration": "17:30", "isPreview": true },
            { "id": "les-3", "title": "Correcting Off-Target or Over-Engineered AI Output", "duration": "16:10", "isPreview": false }
          ]
        },
        {
          "id": "sec-2",
          "title": "Debugging, Refactoring & Code Quality Verification",
          "lessonCount": 3,
          "duration": "0h 50m",
          "lessons": [
            { "id": "les-4", "title": "Systematically Debugging Error Logs & Edge Cases", "duration": "17:15", "isPreview": false },
            { "id": "les-5", "title": "Refactoring Components & Organizing Folder Structure", "duration": "16:45", "isPreview": false },
            { "id": "les-6", "title": "Self Code Review & Maintaining Code Security", "duration": "16:00", "isPreview": false }
          ]
        }
      ]
    }
  },
  {
    "id": "web-performance-seo-optimization-019",
    "title": "Web Performance Optimization & Technical SEO",
    "description": "Improve Core Web Vitals, bundle size, asset loading, and search crawlability for faster and more discoverable web apps.",
    "image": "/assets/images/courses/web-performance-seo.png",
    "slug": "web-performance-seo-optimization",
    "rating": 4.7,
    "reviewCount": 88,
    "featured": false,
    "curriculum": {
      "totalSections": 2,
      "totalLessons": 5,
      "totalDuration": "1h 35m",
      "sections": [
        {
          "id": "sec-1",
          "title": "Measuring Performance, Assets, Fonts & Code Splitting",
          "lessonCount": 3,
          "duration": "0h 55m",
          "lessons": [
            { "id": "les-1", "title": "Reading Performance Metrics & Lighthouse Audits", "duration": "17:30", "isPreview": true },
            { "id": "les-2", "title": "Optimizing Images, Font Loading & Layout Shift", "duration": "19:20", "isPreview": true },
            { "id": "les-3", "title": "Lazy Loading, Code Splitting & Trimming Bundles", "duration": "18:10", "isPreview": false }
          ]
        },
        {
          "id": "sec-2",
          "title": "Meta Tags, Structured Data & Indexing Basics",
          "lessonCount": 2,
          "duration": "0h 40m",
          "lessons": [
            { "id": "les-4", "title": "Title, Description, OpenGraph & Canonical URLs", "duration": "20:15", "isPreview": false },
            { "id": "les-5", "title": "Robots, Sitemaps & Crawler Readiness", "duration": "19:45", "isPreview": false }
          ]
        }
      ]
    }
  },
  {
    "id": "frontend-testing-quality-assurance-020",
    "title": "Frontend Testing & UI Quality Assurance",
    "description": "Catch regressions early by testing components, user interactions, forms, and edge states with confidence before release.",
    "image": "/assets/images/courses/frontend-testing-qa.png",
    "slug": "frontend-testing-quality-assurance",
    "rating": 4.8,
    "reviewCount": 104,
    "featured": false,
    "curriculum": {
      "totalSections": 2,
      "totalLessons": 6,
      "totalDuration": "1h 50m",
      "sections": [
        {
          "id": "sec-1",
          "title": "Testing Strategy, Unit Logic & UI Components",
          "lessonCount": 3,
          "duration": "0h 55m",
          "lessons": [
            { "id": "les-1", "title": "Choosing What to Test in a Frontend App", "duration": "16:50", "isPreview": true },
            { "id": "les-2", "title": "Testing Utility Functions, Formatters & Validation", "duration": "18:10", "isPreview": true },
            { "id": "les-3", "title": "Testing Component Rendering & Conditional States", "duration": "20:00", "isPreview": false }
          ]
        },
        {
          "id": "sec-2",
          "title": "Simulating User Interactions, Forms & Mock APIs",
          "lessonCount": 3,
          "duration": "0h 55m",
          "lessons": [
            { "id": "les-4", "title": "Simulating Clicks, Form Inputs, Search & Pagination", "duration": "19:20", "isPreview": false },
            { "id": "les-5", "title": "Mocking API Responses for Success & Error States", "duration": "18:40", "isPreview": false },
            { "id": "les-6", "title": "Manual QA Checklist Before Submitting & Deploying", "duration": "17:00", "isPreview": false }
          ]
        }
      ]
    }
  }
]
$json$::jsonb) AS item;



UPDATE public.courses AS c
SET
  price = (elem->>'price')::numeric(10, 2)
FROM jsonb_array_elements($json$
[
  { "slug": "frontend-developer-with-reactjs", "price": 49.00 },
  { "slug": "full-stack-javascript-mern", "price": 79.00 },
  { "slug": "full-stack-nextjs-laravel", "price": 89.00 },
  { "slug": "typescript-for-modern-web", "price": 45.00 },
  { "slug": "nextjs-app-router-mastery", "price": 59.00 },
  { "slug": "tailwind-css-responsive-ui", "price": 35.00 },
  { "slug": "nodejs-express-rest-api", "price": 55.00 },
  { "slug": "postgresql-prisma-database-design", "price": 59.00 },
  { "slug": "git-github-ci-cd-workflows", "price": 39.00 },
  { "slug": "docker-containerization-for-devs", "price": 54.00 },
  { "slug": "responsive-web-design-accessibility", "price": 35.00 },
  { "slug": "state-management-data-fetching-react", "price": 49.00 },
  { "slug": "automated-testing-frontend-apis", "price": 45.00 },
  { "slug": "api-security-rate-limiting-auth", "price": 59.00 },
  { "slug": "web-performance-optimization-vitals", "price": 45.00 },
  { "slug": "deployment-cloud-hosting-fullstack", "price": 49.00 },
  { "slug": "ui-ux-design-systems-figma", "price": 54.00 },
  { "slug": "product-management-agile-discovery", "price": 59.00 },
  { "slug": "mobile-ui-ux-prototyping", "price": 49.00 },
  { "slug": "ux-research-usability-testing", "price": 45.00 },
  { "slug": "information-architecture-wireframing", "price": 39.00 },
  { "slug": "design-tokens-multi-brand-libraries", "price": 55.00 },
  { "slug": "ux-writing-microcopy-products", "price": 35.00 },
  { "slug": "micro-interactions-motion-ui", "price": 45.00 },
  { "slug": "product-analytics-funnel-metrics", "price": 54.00 },
  { "slug": "saas-dashboard-complex-table-ui", "price": 59.00 },
  { "slug": "ecommerce-ux-checkout-conversion", "price": 45.00 },
  { "slug": "wcag-accessibility-inclusive-design", "price": 39.00 },
  { "slug": "scrum-kanban-cross-functional-delivery", "price": 45.00 },
  { "slug": "design-sprint-rapid-validation", "price": 45.00 },
  { "slug": "ux-portfolio-case-study-storytelling", "price": 49.00 },
  { "slug": "pricing-onboarding-growth-ux", "price": 39.00 },
  { "slug": "python-data-analysis-fundamentals", "price": 54.00 },
  { "slug": "sql-business-intelligence-analytics", "price": 49.00 },
  { "slug": "prompt-engineering-ai-assisted-dev", "price": 45.00 },
  { "slug": "statistics-probability-data-analysts", "price": 49.00 },
  { "slug": "interactive-dashboards-bi-storytelling", "price": 54.00 },
  { "slug": "machine-learning-fundamentals-python", "price": 69.00 },
  { "slug": "data-pipelines-etl-automation-python", "price": 64.00 },
  { "slug": "advanced-sql-cohort-retention-analysis", "price": 55.00 },
  { "slug": "building-llm-applications-rag", "price": 79.00 },
  { "slug": "ai-agents-multi-step-automation", "price": 75.00 },
  { "slug": "web-scraping-structured-data", "price": 45.00 },
  { "slug": "ab-testing-experimentation-product", "price": 49.00 },
  { "slug": "feature-engineering-tabular-data", "price": 54.00 },
  { "slug": "text-processing-nlp-basics-python", "price": 54.00 },
  { "slug": "ai-evaluation-prompt-regression-testing", "price": 64.00 },
  { "slug": "workflow-automation-webhooks-apis", "price": 49.00 }
]
$json$) AS elem
WHERE c.slug = elem->>'slug';



UPDATE public.courses AS c
SET
  rating = (elem->>'rating')::float8,
  "reviewCount" = COALESCE((elem->>'review_count')::int8, (elem->>'reviewCount')::int8),
  reviews = elem->'reviews'
FROM jsonb_array_elements($json$
[
  {
    "slug": "frontend-developer-with-reactjs",
    "rating": 4.9,
    "reviewCount": 240,
    "reviews": [
      { "id": "rev-1", "user": "Raka Pratama", "role": "Frontend Developer", "rating": 5, "date": "2 weeks ago", "comment": "Penjelasan hooks dan alur state-nya gampang dipahami bahkan buat yang baru pindah ke React." },
      { "id": "rev-2", "user": "Nadia Kusuma", "role": "Junior Web Engineer", "rating": 5, "date": "3 weeks ago", "comment": "Materi integrasi API dan penyusunan komponennya langsung kepakai di project." },
      { "id": "rev-3", "user": "Dimas Saputra", "role": "UI Engineer", "rating": 5, "date": "1 month ago", "comment": "Durasi tiap lesson pas dan tidak bertele-tele, enak buat praktik bareng." }
    ]
  },
  {
    "slug": "full-stack-javascript-mern",
    "rating": 4.8,
    "reviewCount": 196,
    "reviews": [
      { "id": "rev-1", "user": "Bagas Wijaya", "role": "Full-Stack Developer", "rating": 5, "date": "2 weeks ago", "comment": "Enak banget ngelihat nyambungnya Express, MongoDB, dan React dari awal sampai auth." },
      { "id": "rev-2", "user": "Tari Anggraini", "role": "Software Engineer", "rating": 5, "date": "1 month ago", "comment": "Alur JWT-nya dijelaskan dengan jelas jadi tidak bingung saat menghubungkan frontend dan backend." },
      { "id": "rev-3", "user": "Hendra Gunawan", "role": "Bootcamp Student", "rating": 4, "date": "1 month ago", "comment": "Cukup padat materinya, paling mantap di bagian menyusun REST API dan CRUD." }
    ]
  },
  {
    "slug": "full-stack-nextjs-laravel",
    "rating": 4.9,
    "reviewCount": 164,
    "reviews": [
      { "id": "rev-1", "user": "Fajar Ramadhan", "role": "Web Developer", "rating": 5, "date": "1 week ago", "comment": "Jarang ada materi yang bahas integrasi Laravel API dengan Next.js secara rapi dan to the point." },
      { "id": "rev-2", "user": "Dewi Lestari", "role": "Backend & Frontend Dev", "rating": 5, "date": "3 weeks ago", "comment": "Bagian migration, relasi data, sampai validasi form di Next.js sangat membantu." },
      { "id": "rev-3", "user": "Yusuf Maulana", "role": "Full-Stack Dev", "rating": 5, "date": "1 month ago", "comment": "Struktur kodenya rapi dan mudah diikuti untuk aplikasi skala menengah." }
    ]
  },
  {
    "slug": "typescript-for-modern-web",
    "rating": 4.9,
    "reviewCount": 134,
    "reviews": [
      { "id": "rev-1", "user": "Kevin Hartanto", "role": "React Developer", "rating": 5, "date": "2 weeks ago", "comment": "Setelah paham type narrowing dan generics, debug di React jadi jauh lebih sedikit." },
      { "id": "rev-2", "user": "Salsa Maharani", "role": "Frontend Engineer", "rating": 5, "date": "1 month ago", "comment": "Contoh typing props, hooks, dan response API-nya sangat relevan dengan kerjaan sehari-hari." },
      { "id": "rev-3", "user": "Reza Firmansyah", "role": "Web Engineer", "rating": 5, "date": "2 months ago", "comment": "Nggak bikin pusing istilah teori doang karena langsung dipakai di kasus nyata." }
    ]
  },
  {
    "slug": "nextjs-app-router-mastery",
    "rating": 4.8,
    "reviewCount": 178,
    "reviews": [
      { "id": "rev-1", "user": "Aulia Rahman", "role": "Next.js Developer", "rating": 5, "date": "2 weeks ago", "comment": "Perbedaan Server Component dan Client Component akhirnya jadi jelas tanpa muter-muter." },
      { "id": "rev-2", "user": "Gilang Permana", "role": "Frontend Developer", "rating": 5, "date": "3 weeks ago", "comment": "Bagian Server Actions dan revalidation cache sangat berguna untuk bikin halaman dinamis." },
      { "id": "rev-3", "user": "Putri Wulandari", "role": "Web Developer", "rating": 4, "date": "1 month ago", "comment": "Bagus buat yang mau naik level dari React biasa ke App Router modern." }
    ]
  },
  {
    "slug": "tailwind-css-responsive-ui",
    "rating": 4.7,
    "reviewCount": 121,
    "reviews": [
      { "id": "rev-1", "user": "Ilham Akbar", "role": "UI Developer", "rating": 5, "date": "2 weeks ago", "comment": "Bikin layout responsif dan dark mode jadi jauh lebih cepat dan konsisten." },
      { "id": "rev-2", "user": "Rina Novitasari", "role": "Frontend Dev", "rating": 5, "date": "1 month ago", "comment": "Pembagian grid, spacing, dan design token-nya bikin kode styling lebih teratur." },
      { "id": "rev-3", "user": "Arif Hidayat", "role": "Junior Frontend", "rating": 4, "date": "1 month ago", "comment": "Cocok banget buat merapikan tampilan mobile dan desktop dengan cepat." }
    ]
  },
  {
    "slug": "nodejs-express-rest-api",
    "rating": 4.8,
    "reviewCount": 156,
    "reviews": [
      { "id": "rev-1", "user": "Danu Prasetyo", "role": "Backend Developer", "rating": 5, "date": "2 weeks ago", "comment": "Struktur folder berlapis, validasi, dan error handling-nya rapi dan siap dipakai." },
      { "id": "rev-2", "user": "Maya Anggraini", "role": "API Engineer", "rating": 5, "date": "3 weeks ago", "comment": "Enak karena langsung bahas pagination, filtering, dan keamanan endpoint." },
      { "id": "rev-3", "user": "Taufik Hidayat", "role": "Full-Stack Dev", "rating": 4, "date": "1 month ago", "comment": "Sangat membantu buat yang baru menyusun REST API standar industri." }
    ]
  },
  {
    "slug": "postgresql-prisma-database-design",
    "rating": 4.9,
    "reviewCount": 110,
    "reviews": [
      { "id": "rev-1", "user": "Bima Sakti", "role": "Backend Engineer", "rating": 5, "date": "1 week ago", "comment": "Desain relasi tabel dan migration pakai Prisma jadi jauh lebih terstruktur." },
      { "id": "rev-2", "user": "Nabila Putri", "role": "Software Engineer", "rating": 5, "date": "3 weeks ago", "comment": "Penjelasan index, transaksi, dan performa query-nya sangat bermanfaat." },
      { "id": "rev-3", "user": "Yoga Pratama", "role": "Web Developer", "rating": 5, "date": "1 month ago", "comment": "Pas buat memperkuat fondasi database relasional sebelum masuk ke produksi." }
    ]
  },
  {
    "slug": "git-github-ci-cd-workflows",
    "rating": 4.9,
    "reviewCount": 170,
    "reviews": [
      { "id": "rev-1", "user": "Rizky Ananda", "role": "Frontend Engineer", "rating": 5, "date": "2 weeks ago", "comment": "Alur branch, pull request, sampai resolve conflict jadi jauh lebih percaya diri." },
      { "id": "rev-2", "user": "Dian Pertiwi", "role": "Software Dev", "rating": 5, "date": "1 month ago", "comment": "Contoh otomatisasi lint dan build di GitHub Actions mudah diikuti pemula." },
      { "id": "rev-3", "user": "Wahyu Setiawan", "role": "Developer", "rating": 5, "date": "2 months ago", "comment": "Wajib banget buat yang mulai kerja tim pakai Git." }
    ]
  },
  {
    "slug": "docker-containerization-for-devs",
    "rating": 4.8,
    "reviewCount": 115,
    "reviews": [
      { "id": "rev-1", "user": "Aldi Nugroho", "role": "Backend Developer", "rating": 5, "date": "2 weeks ago", "comment": "Menjalankan app dan database lewat Docker Compose akhirnya terasa masuk akal." },
      { "id": "rev-2", "user": "Citra Ayu", "role": "Full-Stack Dev", "rating": 5, "date": "1 month ago", "comment": "Multi-stage build dan pengaturan env/volume dijelaskan dengan runtut." },
      { "id": "rev-3", "user": "Fikri Hakim", "role": "DevOps Enthusiast", "rating": 4, "date": "1 month ago", "comment": "Membantu banget menyamakan environment antar-komputer tim." }
    ]
  },
  {
    "slug": "responsive-web-design-accessibility",
    "rating": 4.7,
    "reviewCount": 98,
    "reviews": [
      { "id": "rev-1", "user": "Lutfi Hakim", "role": "Frontend Developer", "rating": 5, "date": "2 weeks ago", "comment": "Mengingatkan banyak detail penting seperti semantic HTML, kontras, dan fokus keyboard." },
      { "id": "rev-2", "user": "Mega Safitri", "role": "UI Engineer", "rating": 5, "date": "1 month ago", "comment": "Audit pakai DevTools dan penggunaan ARIA jadi lebih tepat sasaran." },
      { "id": "rev-3", "user": "Hafiz Ramadhan", "role": "Web Developer", "rating": 4, "date": "2 months ago", "comment": "Ringkas dan langsung ke praktik yang sering terlewat di proyek web." }
    ]
  },
  {
    "slug": "state-management-data-fetching-react",
    "rating": 4.8,
    "reviewCount": 131,
    "reviews": [
      { "id": "rev-1", "user": "Galih Pratama", "role": "React Engineer", "rating": 5, "date": "1 week ago", "comment": "Sangat membantu membedakan kapan pakai state lokal, URL, atau global store." },
      { "id": "rev-2", "user": "Intan Permata", "role": "Frontend Dev", "rating": 5, "date": "3 weeks ago", "comment": "Penanganan loading, error state, dan sinkronisasi filter bikin UI jauh lebih mulus." },
      { "id": "rev-3", "user": "Eko Kurniawan", "role": "Web Engineer", "rating": 4, "date": "1 month ago", "comment": "Solutif buat masalah re-render berlebih dan fetching data yang berantakan." }
    ]
  },
  {
    "slug": "automated-testing-frontend-apis",
    "rating": 4.8,
    "reviewCount": 94,
    "reviews": [
      { "id": "rev-1", "user": "Bagus Santoso", "role": "QA & Frontend Dev", "rating": 5, "date": "2 weeks ago", "comment": "Belajar ngetes komponen form dan mocking API jadi lebih terarah." },
      { "id": "rev-2", "user": "Sari Indah", "role": "Frontend Engineer", "rating": 5, "date": "1 month ago", "comment": "Membantu menangkap bug regresi sebelum fitur di-push ke production." },
      { "id": "rev-3", "user": "Rendy Wijaya", "role": "Software Engineer", "rating": 4, "date": "2 months ago", "comment": "Cukup jelas untuk mulai membangun kebiasaan testing di project." }
    ]
  },
  {
    "slug": "api-security-rate-limiting-auth",
    "rating": 4.9,
    "reviewCount": 106,
    "reviews": [
      { "id": "rev-1", "user": "Yogi Saputra", "role": "Backend Developer", "rating": 5, "date": "2 weeks ago", "comment": "Pembahasan RBAC, rate limiting, dan sanitasi input sangat relevan buat API publik." },
      { "id": "rev-2", "user": "Ayu Larasati", "role": "Full-Stack Dev", "rating": 5, "date": "1 month ago", "comment": "Membantu memahami trade-off cookie vs token dengan lebih jernih." },
      { "id": "rev-3", "user": "Doni Kusuma", "role": "API Developer", "rating": 5, "date": "1 month ago", "comment": "Materi keamanan yang wajib dikuasai sebelum deploy endpoint." }
    ]
  },
  {
    "slug": "web-performance-optimization-vitals",
    "rating": 4.8,
    "reviewCount": 90,
    "reviews": [
      { "id": "rev-1", "user": "farhan Maulana", "role": "Frontend Engineer", "rating": 5, "date": "2 weeks ago", "comment": "Cara membaca metrik LCP, INP, dan CLS di DevTools jadi jauh lebih jelas." },
      { "id": "rev-2", "user": "Wulan Sari", "role": "Web Performance Dev", "rating": 5, "date": "1 month ago", "comment": "Langkah code splitting dan optimasi aset langsung terasa dampaknya ke loading halaman." },
      { "id": "rev-3", "user": "Candra Wijaya", "role": "Frontend Dev", "rating": 4, "date": "2 months ago", "comment": "Praktis dan banyak insight yang bisa langsung diterapkan." }
    ]
  },
  {
    "slug": "deployment-cloud-hosting-fullstack",
    "rating": 4.7,
    "reviewCount": 99,
    "reviews": [
      { "id": "rev-1", "user": "Beni Pratama", "role": "Full-Stack Engineer", "rating": 5, "date": "2 weeks ago", "comment": "Alur env config, domain/HTTPS, dan monitoring log dijelaskan dengan runtut." },
      { "id": "rev-2", "user": "Mira Agustina", "role": "Web Developer", "rating": 5, "date": "1 month ago", "comment": "Sangat membantu buat yang pertama kali merilis aplikasi full-stack ke cloud." },
      { "id": "rev-3", "user": "Agung Nugroho", "role": "Developer", "rating": 4, "date": "1 month ago", "comment": "Bagus sebagai checklist sebelum go-live aplikasi." }
    ]
  },
  {
    "slug": "ui-ux-design-systems-figma",
    "rating": 4.8,
    "reviewCount": 149,
    "reviews": [
      { "id": "rev-1", "user": "Nisa Rahmawati", "role": "UI/UX Designer", "rating": 5, "date": "2 weeks ago", "comment": "Auto Layout, variants, dan penyusunan komponen di Figma jadi jauh lebih rapi." },
      { "id": "rev-2", "user": "Rian Pratama", "role": "Product Designer", "rating": 5, "date": "3 weeks ago", "comment": "Bagian handoff ke developer bikin komunikasi desain dan kode jauh lebih nyambung." },
      { "id": "rev-3", "user": "Tiara Kusuma", "role": "Junior UI Designer", "rating": 4, "date": "1 month ago", "comment": "Sangat membantu membangun design system yang konsisten sejak awal." }
    ]
  },
  {
    "slug": "product-management-agile-discovery",
    "rating": 4.8,
    "reviewCount": 143,
    "reviews": [
      { "id": "rev-1", "user": "Aditya Putra", "role": "Associate PM", "rating": 5, "date": "2 weeks ago", "comment": "Cara menyusun PRD dan acceptance criteria-nya jelas dan mudah dipahami tim dev." },
      { "id": "rev-2", "user": "amelia Putri", "role": "Product Analyst", "rating": 5, "date": "1 month ago", "comment": "Teknik prioritization dan discovery interview-nya aplikatif banget." },
      { "id": "rev-3", "user": "Lukman Hakim", "role": "Product Manager", "rating": 4, "date": "1 month ago", "comment": "Membantu menyelaraskan roadmap produk dengan eksekusi sprint." }
    ]
  },
  {
    "slug": "mobile-ui-ux-prototyping",
    "rating": 4.8,
    "reviewCount": 114,
    "reviews": [
      { "id": "rev-1", "user": "Vina Oktaviani", "role": "Mobile UI Designer", "rating": 5, "date": "2 weeks ago", "comment": "Bahasan touch target, navigasi bawah, dan prototype flow-nya sangat praktis." },
      { "id": "rev-2", "user": "Zaki Ramadhan", "role": "UI/UX Designer", "rating": 5, "date": "1 month ago", "comment": "Enak buat latihan bikin alur aplikasi mobile yang nyaman dipakai jempol." },
      { "id": "rev-3", "user": "Kiki Amalia", "role": "Designer", "rating": 4, "date": "2 months ago", "comment": "Contoh studi kasusnya jelas dan mudah diikuti." }
    ]
  },
  {
    "slug": "ux-research-usability-testing",
    "rating": 4.7,
    "reviewCount": 91,
    "reviews": [
      { "id": "rev-1", "user": "Sinta Dewi", "role": "UX Researcher", "rating": 5, "date": "2 weeks ago", "comment": "Panduan menyusun pertanyaan interview tanpa bias dan sintesis temuan sangat berguna." },
      { "id": "rev-2", "user": "Bayu Aditya", "role": "Product Designer", "rating": 5, "date": "1 month ago", "comment": "Usability testing jadi lebih terukur setelah tahu cara memetakan titik macet user." },
      { "id": "rev-3", "user": "Fitriani", "role": "UI/UX Designer", "rating": 4, "date": "2 months ago", "comment": "Bagus buat membiasakan keputusan desain berbasis riset." }
    ]
  },
  {
    "slug": "information-architecture-wireframing",
    "rating": 4.7,
    "reviewCount": 78,
    "reviews": [
      { "id": "rev-1", "user": "Eka Saputra", "role": "UX Designer", "rating": 5, "date": "2 weeks ago", "comment": "Card sorting dan sitemap membantu merapikan halaman yang sebelumnya menumpuk." },
      { "id": "rev-2", "user": "Ratna Sari", "role": "Junior UX Designer", "rating": 5, "date": "1 month ago", "comment": "Wireframe low-fidelity jadi lebih fokus ke struktur alur sebelum main warna/visual." },
      { "id": "rev-3", "user": "Joko Susilo", "role": "Web Designer", "rating": 4, "date": "2 months ago", "comment": "Fondasi penting sebelum masuk ke UI hi-fi." }
    ]
  },
  {
    "slug": "design-tokens-multi-brand-libraries",
    "rating": 4.8,
    "reviewCount": 86,
    "reviews": [
      { "id": "rev-1", "user": "Clarissa Tan", "role": "Design System Lead", "rating": 5, "date": "1 week ago", "comment": "Pembagian primitive dan semantic token bikin multi-theme jauh lebih rapi." },
      { "id": "rev-2", "user": "Hadi Wijaya", "role": "UI Designer", "rating": 5, "date": "3 weeks ago", "comment": "Sangat membantu menjaga konsistensi warna, tipografi, dan spacing antar-produk." },
      { "id": "rev-3", "user": "Lina Marlina", "role": "Product Designer", "rating": 4, "date": "1 month ago", "comment": "Penjelasan aturan varian komponennya jelas dan terstruktur." }
    ]
  },
  {
    "slug": "ux-writing-microcopy-products",
    "rating": 4.7,
    "reviewCount": 73,
    "reviews": [
      { "id": "rev-1", "user": "Karina Putri", "role": "UX Writer", "rating": 5, "date": "2 weeks ago", "comment": "Copy di tombol, empty state, dan pesan error jadi jauh lebih manusiawi dan jelas." },
      { "id": "rev-2", "user": "Bagas Pratama", "role": "Product Designer", "rating": 5, "date": "1 month ago", "comment": "Banyak contoh perbaikan microcopy yang langsung terasa bikin user nggak bingung." },
      { "id": "rev-3", "user": "Della Ayu", "role": "Content Designer", "rating": 4, "date": "2 months ago", "comment": "Ringkas tapi banyak insight praktis buat UI sehari-hari." }
    ]
  },
  {
    "slug": "micro-interactions-motion-ui",
    "rating": 4.8,
    "reviewCount": 97,
    "reviews": [
      { "id": "rev-1", "user": "Rafi Ahmad", "role": "UI/Motion Designer", "rating": 5, "date": "2 weeks ago", "comment": "Easing dan durasi transisi jadi lebih halus dan tidak terasa lebay." },
      { "id": "rev-2", "user": "Nadya Putri", "role": "Frontend & UI Dev", "rating": 5, "date": "1 month ago", "comment": "Catatan soal reduced motion dan dokumentasi animasi sangat berguna." },
      { "id": "rev-3", "user": "Oki Setiawan", "role": "UI Designer", "rating": 4, "date": "1 month ago", "comment": "Membantu bikin interaksi tombol dan transisi halaman terasa lebih hidup." }
    ]
  },
  {
    "slug": "product-analytics-funnel-metrics",
    "rating": 4.8,
    "reviewCount": 104,
    "reviews": [
      { "id": "rev-1", "user": "Kevin Wijaya", "role": "Product Analyst", "rating": 5, "date": "2 weeks ago", "comment": "Cara menyusun event tracking dan membaca funnel drop-off sangat jelas." },
      { "id": "rev-2", "user": "sherlyana", "role": "Product Manager", "rating": 5, "date": "1 month ago", "comment": "Kohort retensi dan adopsi fitur jadi lebih mudah dipantau untuk keputusan produk." },
      { "id": "rev-3", "user": "rizal fauzi", "role": "Growth Analyst", "rating": 4, "date": "2 months ago", "comment": "Aplikatif buat menghubungkan data perilaku user dengan prioritas fitur." }
    ]
  },
  {
    "slug": "saas-dashboard-complex-table-ui",
    "rating": 4.9,
    "reviewCount": 120,
    "reviews": [
      { "id": "rev-1", "user": "andre pratama", "role": "UI/UX Designer", "rating": 5, "date": "1 week ago", "comment": "Desain tabel padat data, filter, dan drawer tetap terasa lega dan mudah dibaca." },
      { "id": "rev-2", "user": "bella kusuma", "role": "Product Designer", "rating": 5, "date": "3 weeks ago", "comment": "Sangat cocok buat yang sering mendesain dashboard admin atau operasional." },
      { "id": "rev-3", "user": "fendy gunawan", "role": "Frontend UI Dev", "rating": 5, "date": "1 month ago", "comment": "Solusi tata letak data kompleksnya rapi dan realistis." }
    ]
  },
  {
    "slug": "ecommerce-ux-checkout-conversion",
    "rating": 4.7,
    "reviewCount": 85,
    "reviews": [
      { "id": "rev-1", "user": "novita sari", "role": "UI/UX Designer", "rating": 5, "date": "2 weeks ago", "comment": "Alur katalog, keranjang, sampai checkout jadi lebih ringkas dan minim hambatan." },
      { "id": "rev-2", "user": "irfan hakim", "role": "CRO Specialist", "rating": 5, "date": "1 month ago", "comment": "Detail seperti filter, ringkasan biaya, dan trust signal dijelaskan dengan jelas." },
      { "id": "rev-3", "user": "ayu wulandari", "role": "Designer", "rating": 4, "date": "2 months ago", "comment": "Bagus buat memperbaiki alur belanja supaya user tidak drop di tengah jalan." }
    ]
  },
  {
    "slug": "wcag-accessibility-inclusive-design",
    "rating": 4.8,
    "reviewCount": 81,
    "reviews": [
      { "id": "rev-1", "user": "dina lestari", "role": "Product Designer", "rating": 5, "date": "2 weeks ago", "comment": "Pengecekan kontras, ukuran area klik, dan catatan aksesibilitas sangat terbantu." },
      { "id": "rev-2", "user": "arief rahman", "role": "UI Designer", "rating": 5, "date": "1 month ago", "comment": "Bikin desain lebih inklusif tanpa mengorbankan estetika komponen." },
      { "id": "rev-3", "user": "tari puspita", "role": "UX Designer", "rating": 4, "date": "2 months ago", "comment": "Jelas dan mudah dijadikan standar review desain." }
    ]
  },
  {
    "slug": "scrum-kanban-cross-functional-delivery",
    "rating": 4.7,
    "reviewCount": 93,
    "reviews": [
      { "id": "rev-1", "user": "budi santoso", "role": "Scrum Master", "rating": 5, "date": "2 weeks ago", "comment": "Pengaturan WIP limit, grooming backlog, dan komunikasi lintas tim sangat relevan." },
      { "id": "rev-2", "user": "melani putri", "role": "Product Owner", "rating": 5, "date": "1 month ago", "comment": "Membantu menjaga ritme sprint tetap sehat dan transparan." },
      { "id": "rev-3", "user": "teguh wibowo", "role": "Project Lead", "rating": 4, "date": "2 months ago", "comment": "Praktis diterapkan di tim kecil maupun menengah." }
    ]
  },
  {
    "slug": "design-sprint-rapid-validation",
    "rating": 4.8,
    "reviewCount": 76,
    "reviews": [
      { "id": "rev-1", "user": "siti rahma", "role": "UX Designer", "rating": 5, "date": "2 weeks ago", "comment": "Dari ide mentah sampai prototype teruji user bisa dilakukan jauh lebih terarah." },
      { "id": "rev-2", "user": "dicky pratama", "role": "Product Designer", "rating": 5, "date": "1 month ago", "comment": "Tahapan sketsa, storyboard, dan uji coba 5 user dijelaskan secara runtut." },
      { "id": "rev-3", "user": "monica sari", "role": "UI/UX Designer", "rating": 4, "date": "2 months ago", "comment": "Cocok buat validasi konsep fitur baru dengan cepat." }
    ]
  },
  {
    "slug": "ux-portfolio-case-study-storytelling",
    "rating": 4.8,
    "reviewCount": 108,
    "reviews": [
      { "id": "rev-1", "user": "nadia kusuma", "role": "UI/UX Designer", "rating": 5, "date": "1 week ago", "comment": "Struktur cerita masalah, keputusan desain, dan hasil akhirnya jadi jauh lebih meyakinkan." },
      { "id": "rev-2", "user": "fajar ramadhan", "role": "Product Designer", "rating": 5, "date": "3 weeks ago", "comment": "Sangat membantu menyusun case study yang ringkas tapi tetap berdaya jual saat interview." },
      { "id": "rev-3", "user": "dewi lestari", "role": "Designer", "rating": 4, "date": "1 month ago", "comment": "Banyak tips yang relevan untuk merapikan portofolio." }
    ]
  },
  {
    "slug": "pricing-onboarding-growth-ux",
    "rating": 4.7,
    "reviewCount": 70,
    "reviews": [
      { "id": "rev-1", "user": "bagas wijaya", "role": "Product Designer", "rating": 5, "date": "2 weeks ago", "comment": "Onboarding bertahap dan tabel harga yang jelas bikin user lebih cepat paham nilai produk." },
      { "id": "rev-2", "user": "tari anggraini", "role": "Growth Designer", "rating": 5, "date": "1 month ago", "comment": "Contoh alur aktivasi awal dan penawaran upgrade-nya terasa wajar dan tidak memaksa." },
      { "id": "rev-3", "user": "hendra gunawan", "role": "UI/UX Designer", "rating": 4, "date": "2 months ago", "comment": "Menarik buat melengkapi pengalaman pengguna di awal pemakaian aplikasi." }
    ]
  },
  {
    "slug": "python-data-analysis-fundamentals",
    "rating": 4.8,
    "reviewCount": 191,
    "reviews": [
      { "id": "rev-1", "user": "raka pratama", "role": "Data Analyst", "rating": 5, "date": "2 weeks ago", "comment": "Cleaning data, groupby, dan visualisasi pakai pandas jadi jauh lebih mudah diikuti." },
      { "id": "rev-2", "user": "nabila putri", "role": "Business Analyst", "rating": 5, "date": "3 weeks ago", "comment": "Alur eksplorasi data sampai bikin grafik yang informatif dijelaskan dengan jelas." },
      { "id": "rev-3", "user": "yoga pratama", "role": "Junior Data Analyst", "rating": 4, "date": "1 month ago", "comment": "Pas buat yang baru mulai mengolah data tabular pakai Python." }
    ]
  },
  {
    "slug": "sql-business-intelligence-analytics",
    "rating": 4.7,
    "reviewCount": 128,
    "reviews": [
      { "id": "rev-1", "user": "rizky ananda", "role": "BI Analyst", "rating": 5, "date": "2 weeks ago", "comment": "CTE, window function, dan penyusunan metrik bisnis dijelaskan dengan contoh yang jelas." },
      { "id": "rev-2", "user": "dian pertiwi", "role": "Data Analyst", "rating": 5, "date": "1 month ago", "comment": "Sangat kepakai buat menarik data laporan harian dan mingguan dari database." },
      { "id": "rev-3", "user": "wahyu setiawan", "role": "Analyst", "rating": 4, "date": "2 months ago", "comment": "Membantu naik dari query dasar ke query analitik yang lebih rapi." }
    ]
  },
  {
    "slug": "prompt-engineering-ai-assisted-dev",
    "rating": 4.9,
    "reviewCount": 160,
    "reviews": [
      { "id": "rev-1", "user": "aldi nugroho", "role": "Frontend Developer", "rating": 5, "date": "1 week ago", "comment": "Menyusun konteks, batasan, dan review hasil AI bikin coding lebih cepat tanpa kehilangan kontrol." },
      { "id": "rev-2", "user": "citra ayu", "role": "Full-Stack Dev", "rating": 5, "date": "3 weeks ago", "comment": "Bagian cek edge case dan verifikasi kode sangat penting biar tidak asal copy-paste." },
      { "id": "rev-3", "user": "fikri hakim", "role": "Software Engineer", "rating": 5, "date": "1 month ago", "comment": "Praktis dan langsung nyambung ke workflow pengembangan sehari-hari." }
    ]
  },
  {
    "slug": "statistics-probability-data-analysts",
    "rating": 4.7,
    "reviewCount": 89,
    "reviews": [
      { "id": "rev-1", "user": "lutfi hakim", "role": "Data Analyst", "rating": 5, "date": "2 weeks ago", "comment": "Distribusi, confidence interval, dan hypothesis testing dijelaskan tanpa rumus yang bikin mumet." },
      { "id": "rev-2", "user": "mega safitri", "role": "Product Analyst", "rating": 5, "date": "1 month ago", "comment": "Membantu membaca arti angka dan peluang salah ambil kesimpulan dari data." },
      { "id": "rev-3", "user": "hafiz ramadhan", "role": "Analyst", "rating": 4, "date": "2 months ago", "comment": "Fondasi statistik yang pas buat kebutuhan analisis data." }
    ]
  },
  {
    "slug": "interactive-dashboards-bi-storytelling",
    "rating": 4.8,
    "reviewCount": 96,
    "reviews": [
      { "id": "rev-1", "user": "galih pratama", "role": "BI Developer", "rating": 5, "date": "2 weeks ago", "comment": "Pemilihan jenis chart dan tata letak filter bikin dashboard lebih mudah dipahami manajemen." },
      { "id": "rev-2", "user": "intan permata", "role": "Data Analyst", "rating": 5, "date": "1 month ago", "comment": "Catatan soal definisi metrik, null, dan timezone sangat menyelamatkan saat presentasi." },
      { "id": "rev-3", "user": "eko kurniawan", "role": "Analyst", "rating": 4, "date": "1 month ago", "comment": "Bagus buat mengubah data angka jadi cerita keputusan yang jelas." }
    ]
  },
  {
    "slug": "machine-learning-fundamentals-python",
    "rating": 4.8,
    "reviewCount": 117,
    "reviews": [
      { "id": "rev-1", "user": "bagus santoso", "role": "ML Enthusiast", "rating": 5, "date": "2 weeks ago", "comment": "Alur split data, validasi, sampai evaluasi metrik dijelaskan dengan urutan yang tepat." },
      { "id": "rev-2", "user": "sari indah", "role": "Data Scientist", "rating": 5, "date": "1 month ago", "comment": "Sangat membantu menghindari overfitting dan data leakage sejak latihan awal." },
      { "id": "rev-3", "user": "rendy wijaya", "role": "Data Analyst", "rating": 4, "date": "2 months ago", "comment": "Enak buat memahami dasar model klasifikasi dan regresi." }
    ]
  },
  {
    "slug": "data-pipelines-etl-automation-python",
    "rating": 4.7,
    "reviewCount": 84,
    "reviews": [
      { "id": "rev-1", "user": "yogi saputra", "role": "Data Engineer", "rating": 5, "date": "2 weeks ago", "comment": "Konsep pipeline yang idempotent, retry, dan validasi schema sangat penting buat otomasi data." },
      { "id": "rev-2", "user": "ayu larasati", "role": "Data Analyst", "rating": 5, "date": "1 month ago", "comment": "Mengurangi kerjaan tarik dan bersihin data manual berulang kali." },
      { "id": "rev-3", "user": "doni kusuma", "role": "Developer", "rating": 4, "date": "2 months ago", "comment": "Runtut dan mudah diikuti untuk automasi jadwal harian." }
    ]
  },
  {
    "slug": "advanced-sql-cohort-retention-analysis",
    "rating": 4.8,
    "reviewCount": 95,
    "reviews": [
      { "id": "rev-1", "user": "farhan maulana", "role": "Product Data Analyst", "rating": 5, "date": "1 week ago", "comment": "Query retensi kohort, LAG/LEAD, dan analisis sesi dijelaskan dengan studi kasus nyata." },
      { "id": "rev-2", "user": "wulan sari", "role": "BI Analyst", "rating": 5, "date": "3 weeks ago", "comment": "Sangat membantu melacak retensi user dan celah waktu di funnel." },
      { "id": "rev-3", "user": "candra wijaya", "role": "Data Analyst", "rating": 4, "date": "1 month ago", "comment": "Bagus buat mempertajam SQL analitik." }
    ]
  },
  {
    "slug": "building-llm-applications-rag",
    "rating": 4.9,
    "reviewCount": 146,
    "reviews": [
      { "id": "rev-1", "user": "beni pratama", "role": "AI Engineer", "rating": 5, "date": "1 week ago", "comment": "Chunking, retrieval, dan penyertaan sitasi sumber dijelaskan dengan praktis dan jelas." },
      { "id": "rev-2", "user": "mira agustina", "role": "Full-Stack & AI Dev", "rating": 5, "date": "3 weeks ago", "comment": "Bagian menangani pertanyaan dengan konteks minim sangat berguna untuk aplikasi nyata." },
      { "id": "rev-3", "user": "agung nugroho", "role": "Software Engineer", "rating": 5, "date": "1 month ago", "comment": "Menyambungkan LLM ke dokumen internal jadi jauh lebih terarah." }
    ]
  },
  {
    "slug": "ai-agents-multi-step-automation",
    "rating": 4.8,
    "reviewCount": 123,
    "reviews": [
      { "id": "rev-1", "user": "nisa rahmawati", "role": "Automation Engineer", "rating": 5, "date": "2 weeks ago", "comment": "Skema tool, validasi output, dan approval untuk aksi berisiko dijelaskan dengan matang." },
      { "id": "rev-2", "user": "rian pratama", "role": "AI Developer", "rating": 5, "date": "1 month ago", "comment": "Membantu menyusun alur otomatisasi multi-langkah yang lebih aman dan terpantau." },
      { "id": "rev-3", "user": "tiara kusuma", "role": "Product Engineer", "rating": 4, "date": "1 month ago", "comment": "Banyak insight soal guardrails dan penanganan error." }
    ]
  },
  {
    "slug": "web-scraping-structured-data",
    "rating": 4.7,
    "reviewCount": 87,
    "reviews": [
      { "id": "rev-1", "user": "aditya putra", "role": "Data Engineer", "rating": 5, "date": "2 weeks ago", "comment": "Penanganan pagination, jeda request, dan normalisasi data sangat membantu." },
      { "id": "rev-2", "user": "amelia putri", "role": "Data Analyst", "rating": 5, "date": "1 month ago", "comment": "Enak karena membahas juga cara mengatasi perubahan struktur halaman dan blokir." },
      { "id": "rev-3", "user": "lukman hakim", "role": "Developer", "rating": 4, "date": "2 months ago", "comment": "Praktis buat mengumpulkan dataset publik secara rapi." }
    ]
  },
  {
    "slug": "ab-testing-experimentation-product",
    "rating": 4.8,
    "reviewCount": 92,
    "reviews": [
      { "id": "rev-1", "user": "vina oktaviani", "role": "Product Analyst", "rating": 5, "date": "2 weeks ago", "comment": "Metrik utama vs guardrail, ukuran sampel, dan jebakan ngintip hasil dijelaskan jelas." },
      { "id": "rev-2", "user": "zaki ramadhan", "role": "Product Manager", "rating": 5, "date": "1 month ago", "comment": "Membantu mengambil keputusan rilis fitur berdasarkan data eksperimen yang valid." },
      { "id": "rev-3", "user": "kiki amalia", "role": "Growth Analyst", "rating": 4, "date": "2 months ago", "comment": "Sangat berguna untuk tim produk yang rutin eksperimen." }
    ]
  },
  {
    "slug": "feature-engineering-tabular-data",
    "rating": 4.7,
    "reviewCount": 75,
    "reviews": [
      { "id": "rev-1", "user": "sinta dewi", "role": "Data Analyst", "rating": 5, "date": "2 weeks ago", "comment": "Encoding, agregasi, dan fitur waktu dijelaskan dengan contoh yang mudah dicerna." },
      { "id": "rev-2", "user": "bayu aditya", "role": "ML Engineer", "rating": 5, "date": "1 month ago", "comment": "Sangat membantu menyiapkan fitur bersih tanpa kebocoran data." },
      { "id": "rev-3", "user": "fitriani", "role": "Analyst", "rating": 4, "date": "2 months ago", "comment": "Ringkas dan langsung ke inti pengolahan fitur." }
    ]
  },
  {
    "slug": "text-processing-nlp-basics-python",
    "rating": 4.7,
    "reviewCount": 80,
    "reviews": [
      { "id": "rev-1", "user": "eka saputra", "role": "Data Analyst", "rating": 5, "date": "2 weeks ago", "comment": "Membersihkan teks, mengelompokkan feedback user, dan klasifikasi topik jadi lebih terarah." },
      { "id": "rev-2", "user": "ratna sari", "role": "NLP Enthusiast", "rating": 5, "date": "1 month ago", "comment": "Cocok buat mengolah ulasan pelanggan atau tiket bantuan dalam jumlah banyak." },
      { "id": "rev-3", "user": "joko susilo", "role": "Analyst", "rating": 4, "date": "2 months ago", "comment": "Dasar pemrosesan teksnya jelas dan mudah dipraktikkan." }
    ]
  },
  {
    "slug": "ai-evaluation-prompt-regression-testing",
    "rating": 4.8,
    "reviewCount": 98,
    "reviews": [
      { "id": "rev-1", "user": "clarissa tan", "role": "AI Engineer", "rating": 5, "date": "1 week ago", "comment": "Punya test set dan rubric penilaian bikin perubahan prompt lebih terukur." },
      { "id": "rev-2", "user": "hadi wijaya", "role": "Product Engineer", "rating": 5, "date": "3 weeks ago", "comment": "Membantu mendeteksi penurunan kualitas, latensi, dan biaya sebelum rilis." },
      { "id": "rev-3", "user": "lina marlina", "role": "AI Developer", "rating": 4, "date": "1 month ago", "comment": "Sangat relevan buat menjaga kualitas fitur berbasis LLM." }
    ]
  },
  {
    "slug": "workflow-automation-webhooks-apis",
    "rating": 4.8,
    "reviewCount": 112,
    "reviews": [
      { "id": "rev-1", "user": "karina putri", "role": "Automation Specialist", "rating": 5, "date": "2 weeks ago", "comment": "Menghubungkan webhook, mapping payload, dan mencegah looping dijelaskan dengan jelas." },
      { "id": "rev-2", "user": "bagas pratama", "role": "Full-Stack Dev", "rating": 5, "date": "1 month ago", "comment": "Sangat membantu mengotomasi notifikasi, sinkronisasi data, dan laporan rutin." },
      { "id": "rev-3", "user": "della ayu", "role": "Ops Engineer", "rating": "4", "date": "1 month ago", "comment": "Bagian log error dan penanganan gagal kirimnya sangat berguna." }
    ]
  }
]
$json$) AS elem
WHERE c.slug = elem->>'slug';

