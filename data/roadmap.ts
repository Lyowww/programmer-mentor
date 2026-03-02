import { Roadmap } from "@/types/roadmap";

// Helper to create unique, stable IDs for tasks
const t = (stage: number, week: number, kind: "topic" | "homework", index: number) =>
  `s${stage}-w${week}-${kind}-${index}`;

export const roadmap: Roadmap = {
  stages: [
    {
      id: "stage-0",
      title: "Stage 0 — Computer & Web Basics",
      description: "Understand how the web works and core computer concepts.",
      weeks: [
        {
          id: "stage-0-week-1",
          title: "Week 1 — How the Web Works",
          tasks: [
            { id: t(0, 1, "topic", 1), type: "topic", label: "What is the internet" },
            { id: t(0, 1, "topic", 2), type: "topic", label: "HTTP vs HTTPS basics" },
            { id: t(0, 1, "topic", 3), type: "topic", label: "What is a browser" },
            { id: t(0, 1, "topic", 4), type: "topic", label: "Frontend vs Backend overview" },
            { id: t(0, 1, "topic", 5), type: "topic", label: "How websites load (DNS, request, response)" },
            { id: t(0, 1, "topic", 6), type: "topic", label: "Browser DevTools overview" },
            { id: t(0, 1, "topic", 7), type: "topic", label: "Using the JavaScript console" },
            { id: t(0, 1, "homework", 1), type: "homework", label: "Install VS Code" },
            { id: t(0, 1, "homework", 2), type: "homework", label: "Install Chrome browser" },
            { id: t(0, 1, "homework", 3), type: "homework", label: "Create a basic HTML file and open in browser" },
            { id: t(0, 1, "homework", 4), type: "homework", label: "Use console.log in DevTools" }
          ]
        },
        {
          id: "stage-0-week-2",
          title: "Week 2 — Programming Mindset",
          tasks: [
            { id: t(0, 2, "topic", 1), type: "topic", label: "What is programming" },
            { id: t(0, 2, "topic", 2), type: "topic", label: "Variables and values" },
            { id: t(0, 2, "topic", 3), type: "topic", label: "Thinking in algorithms and steps" },
            { id: t(0, 2, "topic", 4), type: "topic", label: "Conditions and branching" },
            { id: t(0, 2, "topic", 5), type: "topic", label: "Loops and repetition" },
            { id: t(0, 2, "homework", 1), type: "homework", label: "Solve 10 simple logic exercises" },
            { id: t(0, 2, "homework", 2), type: "homework", label: "Write even/odd checker" },
            { id: t(0, 2, "homework", 3), type: "homework", label: "Find max of 2 numbers" },
            { id: t(0, 2, "homework", 4), type: "homework", label: "Generate multiplication table" }
          ]
        }
      ]
    },
    // The remaining stages are structured to cover weeks until Week 36.
    // Each stage groups conceptual progression (HTML, CSS, JS, tooling, React, Next.js).
    {
      id: "stage-1",
      title: "Stage 1 — HTML Fundamentals",
      description: "Build a strong foundation in semantic HTML.",
      weeks: [
        {
          id: "stage-1-week-3",
          title: "Week 3 — HTML Basics",
          tasks: [
            { id: t(1, 3, "topic", 1), type: "topic", label: "Basic page structure: html, head, body" },
            { id: t(1, 3, "topic", 2), type: "topic", label: "Headings, paragraphs, lists" },
            { id: t(1, 3, "topic", 3), type: "topic", label: "Links and images" },
            { id: t(1, 3, "topic", 4), type: "topic", label: "Block vs inline elements" },
            { id: t(1, 3, "homework", 1), type: "homework", label: "Create a personal bio page" },
            { id: t(1, 3, "homework", 2), type: "homework", label: "Add navigation links to sections" }
          ]
        },
        {
          id: "stage-1-week-4",
          title: "Week 4 — Semantic HTML",
          tasks: [
            { id: t(1, 4, "topic", 1), type: "topic", label: "Semantic tags: header, nav, main, footer" },
            { id: t(1, 4, "topic", 2), type: "topic", label: "Sectioning content: section, article, aside" },
            { id: t(1, 4, "topic", 3), type: "topic", label: "Accessibility basics and ARIA roles" },
            { id: t(1, 4, "topic", 4), type: "topic", label: "Forms: input, textarea, select, button" },
            { id: t(1, 4, "homework", 1), type: "homework", label: "Mark up a blog layout semantically" },
            { id: t(1, 4, "homework", 2), type: "homework", label: "Create a contact form" }
          ]
        },
        {
          id: "stage-1-week-5",
          title: "Week 5 — HTML Forms & Tables",
          tasks: [
            { id: t(1, 5, "topic", 1), type: "topic", label: "Form attributes: action, method, name" },
            { id: t(1, 5, "topic", 2), type: "topic", label: "Input types: text, email, number, date" },
            { id: t(1, 5, "topic", 3), type: "topic", label: "Validation attributes: required, min, max" },
            { id: t(1, 5, "topic", 4), type: "topic", label: "Tables: table, tr, th, td" },
            { id: t(1, 5, "homework", 1), type: "homework", label: "Build a registration form" },
            { id: t(1, 5, "homework", 2), type: "homework", label: "Create a pricing table" }
          ]
        },
        {
          id: "stage-1-week-6",
          title: "Week 6 — HTML Project",
          tasks: [
            { id: t(1, 6, "topic", 1), type: "topic", label: "Plan a small static website" },
            { id: t(1, 6, "topic", 2), type: "topic", label: "Structure pages and navigation" },
            { id: t(1, 6, "topic", 3), type: "topic", label: "Ensure semantic HTML usage" },
            { id: t(1, 6, "homework", 1), type: "homework", label: "Build a 3–4 page static website" },
            { id: t(1, 6, "homework", 2), type: "homework", label: "Validate HTML using an online validator" }
          ]
        }
      ]
    },
    {
      id: "stage-2",
      title: "Stage 2 — CSS & Layout",
      description: "Learn how to style and layout web pages.",
      weeks: [
        {
          id: "stage-2-week-7",
          title: "Week 7 — CSS Basics",
          tasks: [
            { id: t(2, 7, "topic", 1), type: "topic", label: "CSS syntax and selectors" },
            { id: t(2, 7, "topic", 2), type: "topic", label: "Colors, fonts, and text styling" },
            { id: t(2, 7, "topic", 3), type: "topic", label: "The box model" },
            { id: t(2, 7, "topic", 4), type: "topic", label: "Classes vs IDs" },
            { id: t(2, 7, "homework", 1), type: "homework", label: "Style the previous HTML project" },
            { id: t(2, 7, "homework", 2), type: "homework", label: "Experiment with font and color themes" }
          ]
        },
        {
          id: "stage-2-week-8",
          title: "Week 8 — Layout & Flexbox",
          tasks: [
            { id: t(2, 8, "topic", 1), type: "topic", label: "Display types: block, inline, inline-block, flex" },
            { id: t(2, 8, "topic", 2), type: "topic", label: "Flexbox container properties" },
            { id: t(2, 8, "topic", 3), type: "topic", label: "Flexbox item properties" },
            { id: t(2, 8, "topic", 4), type: "topic", label: "Building basic layouts with flexbox" },
            { id: t(2, 8, "homework", 1), type: "homework", label: "Rebuild a navbar using flexbox" },
            { id: t(2, 8, "homework", 2), type: "homework", label: "Create a 2-column layout" }
          ]
        },
        {
          id: "stage-2-week-9",
          title: "Week 9 — Responsive Design & Grid",
          tasks: [
            { id: t(2, 9, "topic", 1), type: "topic", label: "Media queries and breakpoints" },
            { id: t(2, 9, "topic", 2), type: "topic", label: "CSS Grid basics" },
            { id: t(2, 9, "topic", 3), type: "topic", label: "Building responsive layouts" },
            { id: t(2, 9, "topic", 4), type: "topic", label: "Mobile-first design" },
            { id: t(2, 9, "homework", 1), type: "homework", label: "Make your project responsive" },
            { id: t(2, 9, "homework", 2), type: "homework", label: "Recreate a simple landing page from Dribbble" }
          ]
        },
        {
          id: "stage-2-week-10",
          title: "Week 10 — CSS Architecture & Components",
          tasks: [
            { id: t(2, 10, "topic", 1), type: "topic", label: "Naming conventions (BEM, utility-first)" },
            { id: t(2, 10, "topic", 2), type: "topic", label: "Re-usable components and design systems" },
            { id: t(2, 10, "topic", 3), type: "topic", label: "Transitions and basic animations" },
            { id: t(2, 10, "homework", 1), type: "homework", label: "Create a small UI component library" },
            { id: t(2, 10, "homework", 2), type: "homework", label: "Document component usage in a style guide" }
          ]
        }
      ]
    },
    {
      id: "stage-3",
      title: "Stage 3 — JavaScript Fundamentals",
      description: "Learn core JavaScript needed for modern frontend.",
      weeks: [
        {
          id: "stage-3-week-11",
          title: "Week 11 — JS Basics",
          tasks: [
            { id: t(3, 11, "topic", 1), type: "topic", label: "Variables (let, const) and types" },
            { id: t(3, 11, "topic", 2), type: "topic", label: "Operators and expressions" },
            { id: t(3, 11, "topic", 3), type: "topic", label: "Control flow: if, switch" },
            { id: t(3, 11, "topic", 4), type: "topic", label: "Loops: for, while" },
            { id: t(3, 11, "homework", 1), type: "homework", label: "Practice 15 basic JS exercises" },
            { id: t(3, 11, "homework", 2), type: "homework", label: "Write a simple calculator" }
          ]
        },
        {
          id: "stage-3-week-12",
          title: "Week 12 — Functions & Arrays",
          tasks: [
            { id: t(3, 12, "topic", 1), type: "topic", label: "Function declarations and expressions" },
            { id: t(3, 12, "topic", 2), type: "topic", label: "Arrow functions" },
            { id: t(3, 12, "topic", 3), type: "topic", label: "Arrays and common methods" },
            { id: t(3, 12, "topic", 4), type: "topic", label: "Higher-order functions: map, filter, reduce" },
            { id: t(3, 12, "homework", 1), type: "homework", label: "Solve array manipulation problems" },
            { id: t(3, 12, "homework", 2), type: "homework", label: "Implement a todo list in plain JS" }
          ]
        },
        {
          id: "stage-3-week-13",
          title: "Week 13 — Objects & DOM",
          tasks: [
            { id: t(3, 13, "topic", 1), type: "topic", label: "Objects and references" },
            { id: t(3, 13, "topic", 2), type: "topic", label: "The DOM and querying elements" },
            { id: t(3, 13, "topic", 3), type: "topic", label: "Event handling" },
            { id: t(3, 13, "topic", 4), type: "topic", label: "Updating the DOM dynamically" },
            { id: t(3, 13, "homework", 1), type: "homework", label: "Add interactivity to your HTML project" },
            { id: t(3, 13, "homework", 2), type: "homework", label: "Build a modal or dropdown component" }
          ]
        },
        {
          id: "stage-3-week-14",
          title: "Week 14 — Async JS & APIs",
          tasks: [
            { id: t(3, 14, "topic", 1), type: "topic", label: "Callbacks, promises, and async/await" },
            { id: t(3, 14, "topic", 2), type: "topic", label: "Fetching data from APIs" },
            { id: t(3, 14, "topic", 3), type: "topic", label: "Error handling" },
            { id: t(3, 14, "topic", 4), type: "topic", label: "LocalStorage basics" },
            { id: t(3, 14, "homework", 1), type: "homework", label: "Build a small app that fetches API data" },
            { id: t(3, 14, "homework", 2), type: "homework", label: "Persist data in localStorage" }
          ]
        },
        {
          id: "stage-3-week-15",
          title: "Week 15 — JS Project",
          tasks: [
            { id: t(3, 15, "topic", 1), type: "topic", label: "Plan a small JavaScript SPA" },
            { id: t(3, 15, "topic", 2), type: "topic", label: "Structure code into modules" },
            { id: t(3, 15, "topic", 3), type: "topic", label: "Handle state and DOM updates" },
            { id: t(3, 15, "homework", 1), type: "homework", label: "Build a small JS project (e.g. weather app)" },
            { id: t(3, 15, "homework", 2), type: "homework", label: "Refactor code for clarity" }
          ]
        }
      ]
    },
    {
      id: "stage-4",
      title: "Stage 4 — Git, Tooling & Ecosystem",
      description: "Learn collaboration tools and modern frontend tooling.",
      weeks: [
        {
          id: "stage-4-week-16",
          title: "Week 16 — Git Basics",
          tasks: [
            { id: t(4, 16, "topic", 1), type: "topic", label: "What is Git and GitHub" },
            { id: t(4, 16, "topic", 2), type: "topic", label: "Repositories, commits, branches" },
            { id: t(4, 16, "topic", 3), type: "topic", label: "Cloning, pushing, pulling" },
            { id: t(4, 16, "homework", 1), type: "homework", label: "Create a repo for your projects" },
            { id: t(4, 16, "homework", 2), type: "homework", label: "Practice branching and merging" }
          ]
        },
        {
          id: "stage-4-week-17",
          title: "Week 17 — NPM, Packages & Scripts",
          tasks: [
            { id: t(4, 17, "topic", 1), type: "topic", label: "Node.js and npm basics" },
            { id: t(4, 17, "topic", 2), type: "topic", label: "Installing and using packages" },
            { id: t(4, 17, "topic", 3), type: "topic", label: "npm scripts" },
            { id: t(4, 17, "homework", 1), type: "homework", label: "Initialize a project with npm" },
            { id: t(4, 17, "homework", 2), type: "homework", label: "Add useful scripts to package.json" }
          ]
        },
        {
          id: "stage-4-week-18",
          title: "Week 18 — Bundlers & Dev Tools",
          tasks: [
            { id: t(4, 18, "topic", 1), type: "topic", label: "Introduction to bundlers (webpack, Vite, etc.)" },
            { id: t(4, 18, "topic", 2), type: "topic", label: "Development servers and hot reload" },
            { id: t(4, 18, "topic", 3), type: "topic", label: "ESLint and Prettier basics" },
            { id: t(4, 18, "homework", 1), type: "homework", label: "Set up linting and formatting" },
            { id: t(4, 18, "homework", 2), type: "homework", label: "Fix lint errors in a project" }
          ]
        },
        {
          id: "stage-4-week-19",
          title: "Week 19 — TypeScript Introduction",
          tasks: [
            { id: t(4, 19, "topic", 1), type: "topic", label: "Why TypeScript" },
            { id: t(4, 19, "topic", 2), type: "topic", label: "Basic types and interfaces" },
            { id: t(4, 19, "topic", 3), type: "topic", label: "Functions and generics basics" },
            { id: t(4, 19, "homework", 1), type: "homework", label: "Convert a JS file to TS" },
            { id: t(4, 19, "homework", 2), type: "homework", label: "Type a small utility library" }
          ]
        },
        {
          id: "stage-4-week-20",
          title: "Week 20 — Workflow & Collaboration",
          tasks: [
            { id: t(4, 20, "topic", 1), type: "topic", label: "Code reviews and pull requests" },
            { id: t(4, 20, "topic", 2), type: "topic", label: "Branching strategies" },
            { id: t(4, 20, "topic", 3), type: "topic", label: "Issue tracking basics" },
            { id: t(4, 20, "homework", 1), type: "homework", label: "Open a PR on GitHub" },
            { id: t(4, 20, "homework", 2), type: "homework", label: "Review and comment on a PR" }
          ]
        }
      ]
    },
    {
      id: "stage-5",
      title: "Stage 5 — React",
      description: "Learn modern React for building component-based UIs.",
      weeks: [
        {
          id: "stage-5-week-21",
          title: "Week 21 — React Basics",
          tasks: [
            { id: t(5, 21, "topic", 1), type: "topic", label: "What is React and JSX" },
            { id: t(5, 21, "topic", 2), type: "topic", label: "Components and props" },
            { id: t(5, 21, "topic", 3), type: "topic", label: "State with useState" },
            { id: t(5, 21, "homework", 1), type: "homework", label: "Create a simple counter app" },
            { id: t(5, 21, "homework", 2), type: "homework", label: "Build a reusable button component" }
          ]
        },
        {
          id: "stage-5-week-22",
          title: "Week 22 — Lists, Forms & Events",
          tasks: [
            { id: t(5, 22, "topic", 1), type: "topic", label: "Rendering lists and keys" },
            { id: t(5, 22, "topic", 2), type: "topic", label: "Controlled components and forms" },
            { id: t(5, 22, "topic", 3), type: "topic", label: "Event handling in React" },
            { id: t(5, 22, "homework", 1), type: "homework", label: "Build a todo app in React" },
            { id: t(5, 22, "homework", 2), type: "homework", label: "Add form validation" }
          ]
        },
        {
          id: "stage-5-week-23",
          title: "Week 23 — Hooks & Effects",
          tasks: [
            { id: t(5, 23, "topic", 1), type: "topic", label: "useEffect and lifecycle" },
            { id: t(5, 23, "topic", 2), type: "topic", label: "Fetching data in React" },
            { id: t(5, 23, "topic", 3), type: "topic", label: "Custom hooks basics" },
            { id: t(5, 23, "homework", 1), type: "homework", label: "Build a data-fetching component" },
            { id: t(5, 23, "homework", 2), type: "homework", label: "Extract logic into a custom hook" }
          ]
        },
        {
          id: "stage-5-week-24",
          title: "Week 24 — Component Patterns & State",
          tasks: [
            { id: t(5, 24, "topic", 1), type: "topic", label: "Lifting state up" },
            { id: t(5, 24, "topic", 2), type: "topic", label: "Context API basics" },
            { id: t(5, 24, "topic", 3), type: "topic", label: "Composition vs inheritance" },
            { id: t(5, 24, "homework", 1), type: "homework", label: "Refactor a component tree with context" },
            { id: t(5, 24, "homework", 2), type: "homework", label: "Create a reusable modal component" }
          ]
        },
        {
          id: "stage-5-week-25",
          title: "Week 25 — React Project",
          tasks: [
            { id: t(5, 25, "topic", 1), type: "topic", label: "Plan a React SPA" },
            { id: t(5, 25, "topic", 2), type: "topic", label: "Routing with React Router or Next" },
            { id: t(5, 25, "topic", 3), type: "topic", label: "State management and data fetching" },
            { id: t(5, 25, "homework", 1), type: "homework", label: "Ship a small React project" },
            { id: t(5, 25, "homework", 2), type: "homework", label: "Deploy to a free hosting platform" }
          ]
        }
      ]
    },
    {
      id: "stage-6",
      title: "Stage 6 — Next.js & Production",
      description: "Use Next.js to build fullstack React apps.",
      weeks: [
        {
          id: "stage-6-week-26",
          title: "Week 26 — Next.js Basics",
          tasks: [
            { id: t(6, 26, "topic", 1), type: "topic", label: "Pages vs App Router concepts" },
            { id: t(6, 26, "topic", 2), type: "topic", label: "Routing and file-based structure" },
            { id: t(6, 26, "topic", 3), type: "topic", label: "Server vs client components" },
            { id: t(6, 26, "homework", 1), type: "homework", label: "Create a basic Next.js app" },
            { id: t(6, 26, "homework", 2), type: "homework", label: "Build a few simple pages" }
          ]
        },
        {
          id: "stage-6-week-27",
          title: "Week 27 — Data Fetching & APIs",
          tasks: [
            { id: t(6, 27, "topic", 1), type: "topic", label: "Data fetching in Next.js (fetch, caching)" },
            { id: t(6, 27, "topic", 2), type: "topic", label: "Route handlers and APIs" },
            { id: t(6, 27, "topic", 3), type: "topic", label: "Environment variables and config" },
            { id: t(6, 27, "homework", 1), type: "homework", label: "Build a Next.js page that calls an API" },
            { id: t(6, 27, "homework", 2), type: "homework", label: "Add loading and error states" }
          ]
        },
        {
          id: "stage-6-week-28",
          title: "Week 28 — Auth & Middleware",
          tasks: [
            { id: t(6, 28, "topic", 1), type: "topic", label: "Authentication concepts" },
            { id: t(6, 28, "topic", 2), type: "topic", label: "Middleware basics in Next.js" },
            { id: t(6, 28, "topic", 3), type: "topic", label: "Protecting routes" },
            { id: t(6, 28, "homework", 1), type: "homework", label: "Set up simple auth flow (even mock)" },
            { id: t(6, 28, "homework", 2), type: "homework", label: "Protect a dashboard route" }
          ]
        },
        {
          id: "stage-6-week-29",
          title: "Week 29 — Performance & SEO",
          tasks: [
            { id: t(6, 29, "topic", 1), type: "topic", label: "Image optimization and next/image" },
            { id: t(6, 29, "topic", 2), type: "topic", label: "Metadata and SEO in Next.js" },
            { id: t(6, 29, "topic", 3), type: "topic", label: "Code splitting and lazy loading" },
            { id: t(6, 29, "homework", 1), type: "homework", label: "Optimize a page's performance" },
            { id: t(6, 29, "homework", 2), type: "homework", label: "Add SEO metadata" }
          ]
        },
        {
          id: "stage-6-week-30",
          title: "Week 30 — Production & Deployment",
          tasks: [
            { id: t(6, 30, "topic", 1), type: "topic", label: "Environment setup for production" },
            { id: t(6, 30, "topic", 2), type: "topic", label: "Logging and error monitoring basics" },
            { id: t(6, 30, "topic", 3), type: "topic", label: "Deploying to Vercel" },
            { id: t(6, 30, "homework", 1), type: "homework", label: "Deploy a Next.js app to Vercel" },
            { id: t(6, 30, "homework", 2), type: "homework", label: "Test and monitor your deployed app" }
          ]
        },
        {
          id: "stage-6-week-31",
          title: "Week 31 — Next.js Project I",
          tasks: [
            { id: t(6, 31, "topic", 1), type: "topic", label: "Define project scope and features" },
            { id: t(6, 31, "topic", 2), type: "topic", label: "Set up project structure" },
            { id: t(6, 31, "topic", 3), type: "topic", label: "Implement core pages and navigation" },
            { id: t(6, 31, "homework", 1), type: "homework", label: "Implement core flows for the project" },
            { id: t(6, 31, "homework", 2), type: "homework", label: "Commit and push regularly" }
          ]
        },
        {
          id: "stage-6-week-32",
          title: "Week 32 — Next.js Project II",
          tasks: [
            { id: t(6, 32, "topic", 1), type: "topic", label: "Add advanced features (filters, search, etc.)" },
            { id: t(6, 32, "topic", 2), type: "topic", label: "Polish UI and UX" },
            { id: t(6, 32, "topic", 3), type: "topic", label: "Improve performance and accessibility" },
            { id: t(6, 32, "homework", 1), type: "homework", label: "Finish and deploy the project" },
            { id: t(6, 32, "homework", 2), type: "homework", label: "Write a README for your project" }
          ]
        },
        {
          id: "stage-6-week-33",
          title: "Week 33 — Polish & Portfolio",
          tasks: [
            { id: t(6, 33, "topic", 1), type: "topic", label: "Review all previous projects" },
            { id: t(6, 33, "topic", 2), type: "topic", label: "Create a portfolio structure" },
            { id: t(6, 33, "topic", 3), type: "topic", label: "Write case studies for projects" },
            { id: t(6, 33, "homework", 1), type: "homework", label: "Build a portfolio site" },
            { id: t(6, 33, "homework", 2), type: "homework", label: "Publish portfolio online" }
          ]
        },
        {
          id: "stage-6-week-34",
          title: "Week 34 — Interview Preparation",
          tasks: [
            { id: t(6, 34, "topic", 1), type: "topic", label: "Common frontend interview topics" },
            { id: t(6, 34, "topic", 2), type: "topic", label: "Behavioral interview preparation" },
            { id: t(6, 34, "topic", 3), type: "topic", label: "Live coding practice" },
            { id: t(6, 34, "homework", 1), type: "homework", label: "Solve interview-style coding problems" },
            { id: t(6, 34, "homework", 2), type: "homework", label: "Mock interview with a friend" }
          ]
        },
        {
          id: "stage-6-week-35",
          title: "Week 35 — Applications & Networking",
          tasks: [
            { id: t(6, 35, "topic", 1), type: "topic", label: "Preparing your CV and LinkedIn" },
            { id: t(6, 35, "topic", 2), type: "topic", label: "Finding job opportunities" },
            { id: t(6, 35, "topic", 3), type: "topic", label: "Networking strategies" },
            { id: t(6, 35, "homework", 1), type: "homework", label: "Apply to several junior roles" },
            { id: t(6, 35, "homework", 2), type: "homework", label: "Reach out to developers for feedback" }
          ]
        },
        {
          id: "stage-6-week-36",
          title: "Week 36 — Review & Next Steps",
          tasks: [
            { id: t(6, 36, "topic", 1), type: "topic", label: "Review your learning journey" },
            { id: t(6, 36, "topic", 2), type: "topic", label: "Identify strengths and gaps" },
            { id: t(6, 36, "topic", 3), type: "topic", label: "Plan next 6–12 months of learning" },
            { id: t(6, 36, "homework", 1), type: "homework", label: "Write a learning retrospective" },
            { id: t(6, 36, "homework", 2), type: "homework", label: "Update portfolio and goals" }
          ]
        }
      ]
    }
  ]
};

