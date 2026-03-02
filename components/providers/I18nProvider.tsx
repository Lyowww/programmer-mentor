"use client";

import React, { createContext, useContext, useMemo, useState } from "react";

type Locale = "en" | "hy" | "ru";

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

const messages: Record<Locale, Record<string, string>> = {
  en: {},
  hy: {
    // Navbar
    "Frontend Roadmap Dashboard": "Ֆրոնտէնդ ճանապարհային քարտեզի վահանակ",
    "Structured 36-week journey from zero to hireable.":
      "Կազմակերպված 36 շաբաթյա ճանապարհ՝ զրոյից մինչև աշխատանքի պատրաստ մասնագետ։",
    "Overall progress": "Ընդհանուր առաջընթաց",
    "Light mode": "Լուսավոր ռեժիմ",
    "Dark mode": "Մութ ռեժիմ",

    // Sidebar
    Stages: "Փուլեր",
    weeks: "շաբաթ",
    "weeks completed": "շաբաթ ավարտված",

    // Stage detail
    "Stage completed 🎉": "Փուլը ավարտված է",
    "Stage progress": "Փուլի առաջընթացը",
    "weeks •": "շաբաթ •",
    "tasks completed": "առաջադրանք ավարտված",
    "Show:": "Ցույց տալ՝",
    "All tasks": "Բոլոր առաջադրանքները",
    "Incomplete only": "Միայն չավարտվածները",
    "Completed only": "Միայն ավարտվածները",

    // Week accordion
    Completed: "Ավարտված",
    "tasks done": "առաջադրանք կատարılmış",
    "Check off each lesson and homework as you complete it.":
      "Ամեն դասը և տնայինը նշեք, երբ ավարտեք դրանք։",
    "Mark week completed": "Նշել շաբաթը որպես ավարտված",
    Lesson: "Դաս",
    Homework: "Տնային",

    // Overall stats card
    "Your journey overview": "Ձեր ճանապարհի ամփոփումը",
    "All stages completed 🎊": "Բոլոր փուլերը ավարտված են",
    "Track your overall progress across all 36 weeks. Come back daily, check off tasks, and watch your progress bar move.":
      "Հետևեք ձեր ընդհանուր առաջընթացին բոլոր 36 շաբաթների ընթացքում։ Ամեն օր վերադարձեք, նշեք կատարված առաջադրանքները և հետևեք առաջընթացի գծին։",
    "Overall completion": "Ընդհանուր ավարտվածություն",
    "Tasks completed": "Կատարված առաջադրանքներ",
    "Stages completed": "Ավարտված փուլեր",
    "Days of focus": "Կենտրոնացված օրեր",
    "In progress": "Ընթացքի մեջ",
    "Day 1": "Օր 1",

    // Roadmap titles, descriptions, weeks and tasks
    "Stage 0 — Computer & Web Basics": "Փուլ 0 — Համակարգչի և վեբի հիմունքներ",
    "Understand how the web works and core computer concepts.":
      "Հասկանալ, թե ինչպես է աշխատում վեբը և ինչ են հիմնական համակարգչային հասկացությունները։",
    "Week 1 — How the Web Works": "Շաբաթ 1 — Ինչպես է աշխատում վեբը",
    "What is the internet": "Ի՞նչ է ինտերնետը",
    "HTTP vs HTTPS basics": "HTTP և HTTPS հիմունքներ",
    "What is a browser": "Ի՞նչ է բրաուզերը",
    "Frontend vs Backend overview": "Frontend ընդդեմ Backend — համառոտ ակնարկ",
    "How websites load (DNS, request, response)":
      "Ինչպես են կայքերը բեռնվում (DNS, հարցում, պատասխան)",
    "Browser DevTools overview": "Բրաուզերի մշակողի գործիքների ակնարկ",
    "Using the JavaScript console": "JavaScript կոնսոլի օգտագործումը",
    "Install VS Code": "Տեղադրել VS Code-ը",
    "Install Chrome browser": "Տեղադրել Chrome բրաուզերը",
    "Create a basic HTML file and open in browser":
      "Ստեղծել պարզ HTML ֆայլ և բացել այն բրաուզերում",
    "Use console.log in DevTools": "Օգտագործել console.log-ը DevTools-ում",
    "Week 2 — Programming Mindset": "Շաբաթ 2 — Ծրագրավորման մտածողություն",
    "What is programming": "Ի՞նչ է ծրագրավորումը",
    "Variables and values": "Փոփոխականներ և արժեքներ",
    "Thinking in algorithms and steps": "Մտածել ալգորիթմներով և քայլերով",
    "Conditions and branching": "Պայմաններ և ճյուղավորում",
    "Loops and repetition": "Կրկնություններ և ցիկլեր",
    "Solve 10 simple logic exercises": "Լուծել 10 պարզ տրամաբանական խնդիր",
    "Write even/odd checker": "Գրել զույգ/կենտ թիվ ստուգող ծրագիր",
    "Find max of 2 numbers": "Գտնել 2 թվի առավելագույնը",
    "Generate multiplication table": "Ստեղծել բազմապատկման աղյուսակ",

    "Stage 1 — HTML Fundamentals": "Փուլ 1 — HTML հիմունքներ",
    "Build a strong foundation in semantic HTML.":
      "Կառուցել ամուր հիմք սեմանտիկ HTML-ի վրա։",
    "Week 3 — HTML Basics": "Շաբաթ 3 — HTML-ի հիմունքներ",
    "Basic page structure: html, head, body":
      "Էջի հիմնական կառուցվածք՝ html, head, body",
    "Headings, paragraphs, lists": "Վերնագրեր, պարբերություններ, ցուցակներ",
    "Links and images": "Հղումներ և պատկերներ",
    "Block vs inline elements": "Block և inline տարրեր",
    "Create a personal bio page": "Ստեղծել անձնական կենսագրական էջ",
    "Add navigation links to sections":
      "Ավելացնել նավիգացիոն հղումներ բաժիններին",
    "Week 4 — Semantic HTML": "Շաբաթ 4 — Սեմանտիկ HTML",
    "Semantic tags: header, nav, main, footer":
      "Սեմանտիկ թեգեր՝ header, nav, main, footer",
    "Sectioning content: section, article, aside":
      "Բովանդակության բաժանում՝ section, article, aside",
    "Accessibility basics and ARIA roles":
      "Մատչելիության հիմունքներ և ARIA դերեր",
    "Forms: input, textarea, select, button":
      "Ձևեր՝ input, textarea, select, button",
    "Mark up a blog layout semantically":
      "Սեմանտիկ markup բլոգի դասավորության համար",
    "Create a contact form": "Ստեղծել կապի ձև",
    "Week 5 — HTML Forms & Tables": "Շաբաթ 5 — HTML ձևեր և աղյուսակներ",
    "Form attributes: action, method, name":
      "Ձևի հատկանիշներ՝ action, method, name",
    "Input types: text, email, number, date":
      "Մուտքագրման տիպեր՝ text, email, number, date",
    "Validation attributes: required, min, max":
      "Վավերացման հատկանիշներ՝ required, min, max",
    "Tables: table, tr, th, td": "Աղյուսակներ՝ table, tr, th, td",
    "Build a registration form": "Կառուցել գրանցման ձև",
    "Create a pricing table": "Ստեղծել գների աղյուսակ",
    "Week 6 — HTML Project": "Շաբաթ 6 — HTML նախագիծ",
    "Plan a small static website": "Պլանավորել փոքր ստատիկ կայք",
    "Structure pages and navigation":
      "Կառուցվածքավորել էջերը և նավիգացիան",
    "Ensure semantic HTML usage": "Ապահովել սեմանտիկ HTML-ի օգտագործումը",
    "Build a 3–4 page static website":
      "Կառուցել 3–4 էջ ունեցող ստատիկ կայք",
    "Validate HTML using an online validator":
      "Վավերացնել HTML-ը առցանց վալիդատորով",

    "Stage 2 — CSS & Layout": "Փուլ 2 — CSS և դիզայն",
    "Learn how to style and layout web pages.":
      "Սովորել, թե ինչպես ձևավորել և դասավորել վեբ էջերը։",
    "Week 7 — CSS Basics": "Շաբաթ 7 — CSS հիմունքներ",
    "CSS syntax and selectors": "CSS շարահյուսություն և սելեկտորներ",
    "Colors, fonts, and text styling": "Գույներ, ֆոնտեր և տեքստի ձևավորում",
    "The box model": "Box մոդել",
    "Classes vs IDs": "Դասեր ընդդեմ ID-ների",
    "Style the previous HTML project":
      "Ձևավորել նախորդ HTML նախագիծը",
    "Experiment with font and color themes":
      "Փորձարկել ֆոնտերի և գույների թեմաներ",
    "Week 8 — Layout & Flexbox": "Շաբաթ 8 — Դասավորում և Flexbox",
    "Display types: block, inline, inline-block, flex":
      "Display տիպեր՝ block, inline, inline-block, flex",
    "Flexbox container properties": "Flexbox կոնտեյների հատկություններ",
    "Flexbox item properties": "Flexbox տարրերի հատկություններ",
    "Building basic layouts with flexbox":
      "Դասավորությունների կառուցում flexbox-ով",
    "Rebuild a navbar using flexbox":
      "Վերակառուցել նավբարը՝ օգտագործելով flexbox",
    "Create a 2-column layout": "Ստեղծել 2 սյունով դասավորություն",
    "Week 9 — Responsive Design & Grid":
      "Շաբաթ 9 — Հարմարվող դիզայն և Grid",
    "Media queries and breakpoints":
      "Media queries և breakpoints",
    "CSS Grid basics": "CSS Grid-ի հիմունքներ",
    "Building responsive layouts": "Հարմարվող դասավորությունների ստեղծում",
    "Mobile-first design": "Mobile-first դիզայն",
    "Make your project responsive":
      "Ձեր նախագիծը դարձնել հարմարվող",
    "Recreate a simple landing page from Dribbble":
      "Վերարտադրել Dribbble-ի պարզ լենդինգ էջ",
    "Week 10 — CSS Architecture & Components":
      "Շաբաթ 10 — CSS معماری և կոմպոնենտներ",
    "Naming conventions (BEM, utility-first)":
      "Անվանավորման կանոններ (BEM, utility-first)",
    "Re-usable components and design systems":
      "Կրկնօգտագործվող կոմպոնենտներ և դիզայն համակարգեր",
    "Transitions and basic animations":
      "Անցումներ և հիմնական անիմացիաներ",
    "Create a small UI component library":
      "Ստեղծել փոքր UI կոմպոնենտների գրադարան",
    "Document component usage in a style guide":
      "Փաստաթղթավորել կոմպոնենտների օգտագործումը ոճի ուղեցույցում",

    "Stage 3 — JavaScript Fundamentals":
      "Փուլ 3 — JavaScript հիմունքներ",
    "Learn core JavaScript needed for modern frontend.":
      "Սովորել ժամանակակից frontend-ի համար անհրաժեշտ հիմնական JavaScript-ը։",
    "Week 11 — JS Basics": "Շաբաթ 11 — JS-ի հիմունքներ",
    "Variables (let, const) and types":
      "Փոփոխականներ (let, const) և տիպեր",
    "Operators and expressions": "Օպերատորներ և արտահայտություններ",
    "Control flow: if, switch": "Կառավարման հոսք՝ if, switch",
    "Loops: for, while": "Ցիկլեր՝ for, while",
    "Practice 15 basic JS exercises":
      "Պրակտիկա՝ 15 հիմնական JS վարժություններ",
    "Write a simple calculator": "Գրել պարզ հաշվիչ",
    "Week 12 — Functions & Arrays": "Շաբաթ 12 — Ֆունկցիաներ և զանգվածներ",
    "Function declarations and expressions":
      "Ֆունկցիաների հայտարարում և արտահայտություններ",
    "Arrow functions": "Աղեղնավոր ֆունկցիաներ (arrow functions)",
    "Arrays and common methods": "Զանգվածներ և տարածված մեթոդներ",
    "Higher-order functions: map, filter, reduce":
      "Բարձր կարգի ֆունկցիաներ՝ map, filter, reduce",
    "Solve array manipulation problems":
      "Լուծել զանգվածների մշակման խնդիրներ",
    "Implement a todo list in plain JS":
      "Իրականացնել գործերի ցանկ (todo list) պարզ JS-ով",
    "Week 13 — Objects & DOM": "Շաբաթ 13 — Օբյեկտներ և DOM",
    "Objects and references": "Օբյեկտներ և հղումներ",
    "The DOM and querying elements": "DOM և տարրերի որոնում",
    "Event handling": "Իրադարձությունների մշակում",
    "Updating the DOM dynamically": "DOM-ի դինամիկ թարմացում",
    "Add interactivity to your HTML project":
      "Ավելացնել ինտերակտիվություն ձեր HTML նախագծին",
    "Build a modal or dropdown component":
      "Կառուցել մոդալ կամ թափվող կոմպոնենտ",
    "Week 14 — Async JS & APIs": "Շաբաթ 14 — Ասինխրոն JS և API-ներ",
    "Callbacks, promises, and async/await":
      "Հետկանչեր (callbacks), խոստումներ (promises) և async/await",
    "Fetching data from APIs": "Տվյալների ստացում API-ներից",
    "Error handling": "Սխալների մշակում",
    "LocalStorage basics": "LocalStorage-ի հիմունքներ",
    "Build a small app that fetches API data":
      "Կառուցել փոքր հավելված, որը ստանում է տվյալներ API-ից",
    "Persist data in localStorage":
      "Պահպանել տվյալները localStorage-ում",
    "Week 15 — JS Project": "Շաբաթ 15 — JS նախագիծ",
    "Plan a small JavaScript SPA":
      "Պլանավորել փոքր JavaScript SPA",
    "Structure code into modules":
      "Կազմակերպել կոդը մոդուլների",
    "Handle state and DOM updates":
      "Կառավարել state-ը և DOM-ի թարմացումները",
    "Build a small JS project (e.g. weather app)":
      "Կառուցել փոքր JS նախագիծ (օրինակ՝ եղանակի հավելված)",
    "Refactor code for clarity": "Ռեֆակտորինգ անել կոդը պարզության համար",

    "Stage 4 — Git, Tooling & Ecosystem":
      "Փուլ 4 — Git, գործիքներ և էկոհամակարգ",
    "Learn collaboration tools and modern frontend tooling.":
      "Սովորել համատեղ աշխատանքի գործիքներ և ժամանակակից frontend գործիքներ։",
    "Week 16 — Git Basics": "Շաբաթ 16 — Git-ի հիմունքներ",
    "What is Git and GitHub": "Ի՞նչ են Git-ը և GitHub-ը",
    "Repositories, commits, branches":
      "Պահոցներ (repositories), commit-ներ, ճյուղեր (branches)",
    "Cloning, pushing, pulling": "Cloning, pushing, pulling գործողություններ",
    "Create a repo for your projects":
      "Ստեղծել պահոց ձեր նախագծերի համար",
    "Practice branching and merging":
      "Պրակտիկա ճյուղավորման և միավորման մեջ",
    "Week 17 — NPM, Packages & Scripts":
      "Շաբաթ 17 — NPM, փաթեթներ և սքրիպտներ",
    "Node.js and npm basics": "Node.js և npm հիմունքներ",
    "Installing and using packages":
      "Փաթեթների տեղադրում և օգտագործում",
    "npm scripts": "npm սքրիպտներ",
    "Initialize a project with npm":
      "Նախագիծի նախաձեռնություն npm-ով",
    "Add useful scripts to package.json":
      "Ավելացնել օգտակար սքրիպտներ package.json-ում",
    "Week 18 — Bundlers & Dev Tools":
      "Շաբաթ 18 — Bundler-ներ և մշակողի գործիքներ",
    "Introduction to bundlers (webpack, Vite, etc.)":
      "Ներածություն bundler-ների (webpack, Vite և այլն)",
    "Development servers and hot reload":
      "Զարգացման սերվերներ և hot reload",
    "ESLint and Prettier basics": "ESLint և Prettier հիմունքներ",
    "Set up linting and formatting":
      "Կարգավորել linting-ը և format-ը",
    "Fix lint errors in a project":
      "Ուղղել lint-ի սխալները նախագծում",
    "Week 19 — TypeScript Introduction":
      "Շաբաթ 19 — Ներածություն TypeScript",
    "Why TypeScript": "Ինչու TypeScript",
    "Basic types and interfaces": "Հիմնական տիպեր և ինտերֆեյսներ",
    "Functions and generics basics":
      "Ֆունկցիաների և գեներիկների հիմունքներ",
    "Convert a JS file to TS":
      "Վերափոխել JS ֆայլը TS-ի",
    "Type a small utility library":
      "Տիպավորել փոքր utility գրադարան",
    "Week 20 — Workflow & Collaboration":
      "Շաբաթ 20 — Աշխատանքային հոսք և համագործակցություն",
    "Code reviews and pull requests":
      "Կոդի վերանայումներ և pull request-ներ",
    "Branching strategies": "Ճյուղավորման ռազմավարություններ",
    "Issue tracking basics": "Խնդիրների հետևման հիմունքներ",
    "Open a PR on GitHub": "Բացել PR GitHub-ում",
    "Review and comment on a PR":
      "Վերանայել և వ్యాఖ్య оставить PR-ի վրա",

    "Stage 5 — React": "Փուլ 5 — React",
    "Learn modern React for building component-based UIs.":
      "Սովորել ժամանակակից React՝ կոմպոնենտային UI-ներ կառուցելու համար։",
    "Week 21 — React Basics": "Շաբաթ 21 — React-ի հիմունքներ",
    "What is React and JSX": "Ի՞նչ են React-ը և JSX-ը",
    "Components and props": "Կոմպոնենտներ և props-եր",
    "State with useState": "State useState hook-ով",
    "Create a simple counter app":
      "Ստեղծել պարզ հաշվիչ հավելված",
    "Build a reusable button component":
      "Կառուցել կրկնօգտագործվող կոճակի կոմպոնենտ",
    "Week 22 — Lists, Forms & Events":
      "Շաբաթ 22 — Ցանկեր, ձևեր և իրադարձություններ",
    "Rendering lists and keys": "Ցանկերի արտապատկերում և key-եր",
    "Controlled components and forms":
      "Կառավարվող կոմպոնենտներ և ձևեր",
    "Event handling in React": "Իրադարձությունների մշակում React-ում",
    "Build a todo app in React":
      "Կառուցել todo հավելված React-ով",
    "Add form validation": "Ավելացնել ձևի վավերացում",
    "Week 23 — Hooks & Effects": "Շաբաթ 23 — Hooks և effects",
    "useEffect and lifecycle": "useEffect և կոմպոնենտի ցիկլ",
    "Fetching data in React": "Տվյալների ստացում React-ում",
    "Custom hooks basics": "Custom hook-ների հիմունքներ",
    "Build a data-fetching component":
      "Կառուցել տվյալներ ստացող կոմպոնենտ",
    "Extract logic into a custom hook":
      "Տրամաբանությունը տեղափոխել custom hook-ի մեջ",
    "Week 24 — Component Patterns & State":
      "Շաբաթ 24 — Կոմպոնենտների pattern-ներ և state",
    "Lifting state up": "State-ի բարձրացում (lifting state up)",
    "Context API basics": "Context API-ի հիմունքներ",
    "Composition vs inheritance":
      "Կոմպոզիցիա ընդդեմ ժառանգականության",
    "Refactor a component tree with context":
      "Ռեֆակտորինգ կոմպոնենտների ծառի՝ օգտագործելով context",
    "Create a reusable modal component":
      "Ստեղծել կրկնօգտագործվող մոդալ կոմպոնենտ",
    "Week 25 — React Project": "Շաբաթ 25 — React նախագիծ",
    "Plan a React SPA": "Պլանավորել React SPA",
    "Routing with React Router or Next":
      "Routing React Router-ով կամ Next-ով",
    "State management and data fetching":
      "State-ի կառավարում և տվյալների ստացում",
    "Ship a small React project":
      "Ավարտել և հրապարակել փոքր React նախագիծ",
    "Deploy to a free hosting platform":
      "Դեպլոյ անել անվճար հոստինգի հարթակում",

    "Stage 6 — Next.js & Production":
      "Փուլ 6 — Next.js և production",
    "Use Next.js to build fullstack React apps.":
      "Օգտագործել Next.js՝ fullstack React հավելվածներ կառուցելու համար։",
    "Week 26 — Next.js Basics": "Շաբաթ 26 — Next.js-ի հիմունքներ",
    "Pages vs App Router concepts":
      "Pages և App Router հասկացություններ",
    "Routing and file-based structure":
      "Routing և ֆայլային կառուցվածք",
    "Server vs client components":
      "Server և client կոմպոնենտներ",
    "Create a basic Next.js app":
      "Ստեղծել հիմնական Next.js հավելված",
    "Build a few simple pages": "Կառուցել մի քանի պարզ էջ",
    "Week 27 — Data Fetching & APIs":
      "Շաբաթ 27 — Տվյալների ստացում և API-ներ",
    "Data fetching in Next.js (fetch, caching)":
      "Տվյալների ստացում Next.js-ում (fetch, caching)",
    "Route handlers and APIs": "Route handler-ներ և API-ներ",
    "Environment variables and config":
      "Միջավայրի փոփոխականներ և կարգավորումներ",
    "Build a Next.js page that calls an API":
      "Կառուցել Next.js էջ, որը դիմում է API-ին",
    "Add loading and error states":
      "Ավելացնել բեռնման և սխալի վիճակներ",
    "Week 28 — Auth & Middleware":
      "Շաբաթ 28 — Auth և Middleware",
    "Authentication concepts": "Նույնականացման հիմունքներ",
    "Middleware basics in Next.js":
      "Middleware-ի հիմունքներ Next.js-ում",
    "Protecting routes": "Ուղիների պաշտպանություն",
    "Set up simple auth flow (even mock)":
      "Կարգավորել պարզ auth հոսք (նույնիսկ mock)",
    "Protect a dashboard route":
      "Պաշտպանել dashboard-ի ուղին",
    "Week 29 — Performance & SEO":
      "Շաբաթ 29 — Արտադրողականություն և SEO",
    "Image optimization and next/image":
      "Պատկերների օպտիմիզացում և next/image",
    "Metadata and SEO in Next.js":
      "Մետատվյալներ և SEO Next.js-ում",
    "Code splitting and lazy loading":
      "Կոդի բաժանում և դանդաղ բեռնում",
    "Optimize a page's performance":
      "Օպտիմալացնել էջի արտադրողականությունը",
    "Add SEO metadata": "Ավելացնել SEO մետատվյալներ",
    "Week 30 — Production & Deployment":
      "Շաբաթ 30 — Production և deployment",
    "Environment setup for production":
      "Միջավայրի կարգավորում production-ի համար",
    "Logging and error monitoring basics":
      "Լոգինգ և սխալների մոնիթորինգի հիմունքներ",
    "Deploying to Vercel": "Deployment Vercel-ում",
    "Deploy a Next.js app to Vercel":
      "Deploy անել Next.js հավելվածը Vercel-ում",
    "Test and monitor your deployed app":
      "Թեստավորել և մոնիթորինգ անել deploy արված հավելվածը",
    "Week 31 — Next.js Project I":
      "Շաբաթ 31 — Next.js նախագիծ I",
    "Define project scope and features":
      "Սահմանել նախագծի շրջանակը և ֆունկցիոնալը",
    "Set up project structure":
      "Կարգավորել նախագծի կառուցվածքը",
    "Implement core pages and navigation":
      "Իրականացնել հիմնական էջերն ու նավիգացիան",
    "Implement core flows for the project":
      "Իրականացնել նախագծի հիմնական հոսքերը",
    "Commit and push regularly":
      "Պարբերաբար անել commit և push",
    "Week 32 — Next.js Project II":
      "Շաբաթ 32 — Next.js նախագիծ II",
    "Add advanced features (filters, search, etc.)":
      "Ավելացնել առաջադեմ հնարավորություններ (ֆիլտրեր, որոնում և այլն)",
    "Polish UI and UX": "Մշակել UI-ն և UX-ը",
    "Improve performance and accessibility":
      "Բարելավել արտադրողականությունն ու մատչելիությունը",
    "Finish and deploy the project":
      "Ավարտել և deploy անել նախագիծը",
    "Write a README for your project":
      "Գրել README ձեր նախագծի համար",
    "Week 33 — Polish & Portfolio":
      "Շաբաթ 33 — Մշակում և պորտֆոլիո",
    "Review all previous projects":
      "Կրկին դիտարկել բոլոր նախորդ նախագծերը",
    "Create a portfolio structure":
      "Ստեղծել պորտֆոլիոյի կառուցվածք",
    "Write case studies for projects":
      "Գրել case study-ներ նախագծերի համար",
    "Build a portfolio site":
      "Կառուցել պորտֆոլիոյի կայք",
    "Publish portfolio online":
      "Տեղադրել պորտֆոլիոն առցանց",
    "Week 34 — Interview Preparation":
      "Շաբաթ 34 — Զրույցի (ինտերվյուի) պատրաստում",
    "Common frontend interview topics":
      "Ֆրոնտէնդ զրույցների հիմնական թեմաներ",
    "Behavioral interview preparation":
      "Վարքային հարցազրույցի պատրաստում",
    "Live coding practice": "Կենդանի կոդ գրելու պրակտիկա",
    "Solve interview-style coding problems":
      "Լուծել զրույցների ոճի ծրագրավորման խնդիրներ",
    "Mock interview with a friend":
      "Փորձնական զրույց ընկերոջ հետ",
    "Week 35 — Applications & Networking":
      "Շաբաթ 35 — Դիմումներ և նեթվորքինգ",
    "Preparing your CV and LinkedIn":
      "CV-ի և LinkedIn-ի պատրաստում",
    "Finding job opportunities":
      "Աշխատանքի հնարավորությունների որոնում",
    "Networking strategies": "Նեթվորքինգի ռազմավարություններ",
    "Apply to several junior roles":
      "Դիմել մի քանի junior հաստիքների",
    "Reach out to developers for feedback":
      "Կապ հաստատել ծրագրավորողների հետ կարծիքի համար",
    "Week 36 — Review & Next Steps":
      "Շաբաթ 36 — Վերանայում և հաջորդ քայլեր",
    "Review your learning journey":
      "Վերանայել ձեր ուսման ուղին",
    "Identify strengths and gaps":
      "Բացահայտել ուժեղ և թույլ կողմերը",
    "Plan next 6–12 months of learning":
      "Պլանավորել հաջորդ 6–12 ամիսների ուսումը",
    "Write a learning retrospective":
      "Գրել ուսման ռետրոսպեկտիվ",
    "Update portfolio and goals":
      "Թարմացնել պորտֆոլիոն և նպատակները"
  },
  ru: {
    // Navbar
    "Frontend Roadmap Dashboard": "Панель дорожной карты фронтенд‑разработчика",
    "Structured 36-week journey from zero to hireable.":
      "Структурированный 36‑недельный путь от нуля до уровня джуна.",
    "Overall progress": "Общий прогресс",
    "Light mode": "Светлая тема",
    "Dark mode": "Тёмная тема",

    // Sidebar
    Stages: "Этапы",
    weeks: "нед.",
    "weeks completed": "нед. завершено",

    // Stage detail
    "Stage completed 🎉": "Этап завершен",
    "Stage progress": "Прогресс по этапу",
    "weeks •": "нед. •",
    "tasks completed": "задач завершено",
    "Show:": "Показать:",
    "All tasks": "Все задачи",
    "Incomplete only": "Только незавершенные",
    "Completed only": "Только завершенные",

    // Week accordion
    Completed: "Завершено",
    "tasks done": "задач выполнено",
    "Check off each lesson and homework as you complete it.":
      "Отмечайте каждый урок и домашнее задание по мере выполнения.",
    "Mark week completed": "Отметить неделю завершенной",
    Lesson: "Урок",
    Homework: "Домашнее",

    // Overall stats card
    "Your journey overview": "Обзор вашего пути",
    "All stages completed 🎊": "Все этапы завершены",
    "Track your overall progress across all 36 weeks. Come back daily, check off tasks, and watch your progress bar move.":
      "Отслеживайте общий прогресс на протяжении всех 36 недель. Возвращайтесь каждый день, отмечайте выполненные задачи и наблюдайте, как растет ваш прогресс.",
    "Overall completion": "Общая завершенность",
    "Tasks completed": "Задач выполнено",
    "Stages completed": "Этапов завершено",
    "Days of focus": "Дни фокуса",
    "In progress": "В процессе",
    "Day 1": "День 1",

    // Roadmap titles, descriptions, weeks and tasks
    "Stage 0 — Computer & Web Basics": "Этап 0 — Основы компьютера и веба",
    "Understand how the web works and core computer concepts.":
      "Понять, как работает веб и какие есть базовые компьютерные понятия.",
    "Week 1 — How the Web Works": "Неделя 1 — Как работает веб",
    "What is the internet": "Что такое интернет",
    "HTTP vs HTTPS basics": "Основы HTTP и HTTPS",
    "What is a browser": "Что такое браузер",
    "Frontend vs Backend overview": "Frontend и Backend — краткий обзор",
    "How websites load (DNS, request, response)":
      "Как загружаются сайты (DNS, запрос, ответ)",
    "Browser DevTools overview": "Обзор инструментов разработчика в браузере",
    "Using the JavaScript console": "Использование JavaScript‑консоли",
    "Install VS Code": "Установить VS Code",
    "Install Chrome browser": "Установить браузер Chrome",
    "Create a basic HTML file and open in browser":
      "Создать простой HTML‑файл и открыть его в браузере",
    "Use console.log in DevTools": "Использовать console.log в DevTools",
    "Week 2 — Programming Mindset": "Неделя 2 — Мышление программиста",
    "What is programming": "Что такое программирование",
    "Variables and values": "Переменные и значения",
    "Thinking in algorithms and steps":
      "Мышление алгоритмами и шагами",
    "Conditions and branching": "Условия и ветвления",
    "Loops and repetition": "Циклы и повторения",
    "Solve 10 simple logic exercises":
      "Решить 10 простых логических задач",
    "Write even/odd checker": "Написать проверку четное/нечетное",
    "Find max of 2 numbers": "Найти максимум из двух чисел",
    "Generate multiplication table":
      "Сгенерировать таблицу умножения",

    "Stage 1 — HTML Fundamentals": "Этап 1 — Основы HTML",
    "Build a strong foundation in semantic HTML.":
      "Построить прочную базу в семантическом HTML.",
    "Week 3 — HTML Basics": "Неделя 3 — Основы HTML",
    "Basic page structure: html, head, body":
      "Базовая структура страницы: html, head, body",
    "Headings, paragraphs, lists": "Заголовки, абзацы, списки",
    "Links and images": "Ссылки и изображения",
    "Block vs inline elements": "Блочные и строчные элементы",
    "Create a personal bio page": "Создать личную страницу‑биографию",
    "Add navigation links to sections":
      "Добавить навигационные ссылки к секциям",
    "Week 4 — Semantic HTML": "Неделя 4 — Семантический HTML",
    "Semantic tags: header, nav, main, footer":
      "Семантические теги: header, nav, main, footer",
    "Sectioning content: section, article, aside":
      "Секционирование контента: section, article, aside",
    "Accessibility basics and ARIA roles":
      "Основы доступности и роли ARIA",
    "Forms: input, textarea, select, button":
      "Формы: input, textarea, select, button",
    "Mark up a blog layout semantically":
      "Семантически разметить макет блога",
    "Create a contact form": "Создать форму контактов",
    "Week 5 — HTML Forms & Tables":
      "Неделя 5 — Формы и таблицы в HTML",
    "Form attributes: action, method, name":
      "Атрибуты формы: action, method, name",
    "Input types: text, email, number, date":
      "Типы полей ввода: text, email, number, date",
    "Validation attributes: required, min, max":
      "Атрибуты валидации: required, min, max",
    "Tables: table, tr, th, td":
      "Таблицы: table, tr, th, td",
    "Build a registration form":
      "Создать форму регистрации",
    "Create a pricing table": "Создать таблицу тарифов",
    "Week 6 — HTML Project": "Неделя 6 — HTML‑проект",
    "Plan a small static website":
      "Спланировать небольшой статический сайт",
    "Structure pages and navigation":
      "Продумать структуру страниц и навигации",
    "Ensure semantic HTML usage":
      "Убедиться в использовании семантического HTML",
    "Build a 3–4 page static website":
      "Создать статический сайт на 3–4 страницы",
    "Validate HTML using an online validator":
      "Проверить HTML с помощью онлайн‑валидатора",

    "Stage 2 — CSS & Layout": "Этап 2 — CSS и вёрстка",
    "Learn how to style and layout web pages.":
      "Научиться стилизовать и верстать веб‑страницы.",
    "Week 7 — CSS Basics": "Неделя 7 — Основы CSS",
    "CSS syntax and selectors":
      "Синтаксис CSS и селекторы",
    "Colors, fonts, and text styling":
      "Цвета, шрифты и оформление текста",
    "The box model": "Модель коробки (box model)",
    "Classes vs IDs": "Классы и идентификаторы",
    "Style the previous HTML project":
      "Стилизовать предыдущий HTML‑проект",
    "Experiment with font and color themes":
      "Поэкспериментировать с шрифтами и цветовыми темами",
    "Week 8 — Layout & Flexbox":
      "Неделя 8 — Вёрстка и Flexbox",
    "Display types: block, inline, inline-block, flex":
      "Типы display: block, inline, inline-block, flex",
    "Flexbox container properties":
      "Свойства flex‑контейнера",
    "Flexbox item properties":
      "Свойства flex‑элементов",
    "Building basic layouts with flexbox":
      "Создание базовой вёрстки с помощью flexbox",
    "Rebuild a navbar using flexbox":
      "Переделать навбар, используя flexbox",
    "Create a 2-column layout":
      "Создать двухколоночную вёрстку",
    "Week 9 — Responsive Design & Grid":
      "Неделя 9 — Адаптивный дизайн и Grid",
    "Media queries and breakpoints":
      "Media queries и брейкпоинты",
    "CSS Grid basics": "Основы CSS Grid",
    "Building responsive layouts":
      "Создание адаптивных макетов",
    "Mobile-first design": "Подход mobile‑first",
    "Make your project responsive":
      "Сделать проект адаптивным",
    "Recreate a simple landing page from Dribbble":
      "Повторить простой лендинг с Dribbble",
    "Week 10 — CSS Architecture & Components":
      "Неделя 10 — Архитектура CSS и компоненты",
    "Naming conventions (BEM, utility-first)":
      "Подходы к именованию (BEM, utility‑first)",
    "Re-usable components and design systems":
      "Переиспользуемые компоненты и дизайн‑системы",
    "Transitions and basic animations":
      "Переходы и базовые анимации",
    "Create a small UI component library":
      "Создать небольшую библиотеку UI‑компонентов",
    "Document component usage in a style guide":
      "Задокументировать использование компонентов в гайде по стилю",

    "Stage 3 — JavaScript Fundamentals":
      "Этап 3 — Основы JavaScript",
    "Learn core JavaScript needed for modern frontend.":
      "Освоить базовый JavaScript, необходимый современному фронтендеру.",
    "Week 11 — JS Basics": "Неделя 11 — Основы JS",
    "Variables (let, const) and types":
      "Переменные (let, const) и типы",
    "Operators and expressions":
      "Операторы и выражения",
    "Control flow: if, switch":
      "Управляющие конструкции: if, switch",
    "Loops: for, while": "Циклы: for, while",
    "Practice 15 basic JS exercises":
      "Решить 15 базовых задач по JS",
    "Write a simple calculator":
      "Написать простой калькулятор",
    "Week 12 — Functions & Arrays":
      "Неделя 12 — Функции и массивы",
    "Function declarations and expressions":
      "Объявления и выражения функций",
    "Arrow functions": "Стрелочные функции",
    "Arrays and common methods":
      "Массивы и основные методы",
    "Higher-order functions: map, filter, reduce":
      "Функции высшего порядка: map, filter, reduce",
    "Solve array manipulation problems":
      "Решить задачи на работу с массивами",
    "Implement a todo list in plain JS":
      "Реализовать список дел на чистом JS",
    "Week 13 — Objects & DOM":
      "Неделя 13 — Объекты и DOM",
    "Objects and references":
      "Объекты и ссылки",
    "The DOM and querying elements":
      "DOM и поиск элементов",
    "Event handling": "Обработка событий",
    "Updating the DOM dynamically":
      "Динамическое обновление DOM",
    "Add interactivity to your HTML project":
      "Добавить интерактивность в ваш HTML‑проект",
    "Build a modal or dropdown component":
      "Создать модальное окно или выпадающее меню",
    "Week 14 — Async JS & APIs":
      "Неделя 14 — Асинхронный JS и API",
    "Callbacks, promises, and async/await":
      "Callbacks, промисы и async/await",
    "Fetching data from APIs":
      "Получение данных из API",
    "Error handling": "Обработка ошибок",
    "LocalStorage basics":
      "Основы LocalStorage",
    "Build a small app that fetches API data":
      "Создать небольшое приложение, которое получает данные из API",
    "Persist data in localStorage":
      "Сохранять данные в localStorage",
    "Week 15 — JS Project": "Неделя 15 — JS‑проект",
    "Plan a small JavaScript SPA":
      "Спланировать небольшое JS‑SPA",
    "Structure code into modules":
      "Структурировать код на модули",
    "Handle state and DOM updates":
      "Обрабатывать состояние и обновление DOM",
    "Build a small JS project (e.g. weather app)":
      "Создать небольшой JS‑проект (например, приложение погоды)",
    "Refactor code for clarity":
      "Отрефакторить код для понятности",

    "Stage 4 — Git, Tooling & Ecosystem":
      "Этап 4 — Git, инструменты и экосистема",
    "Learn collaboration tools and modern frontend tooling.":
      "Изучить инструменты совместной работы и современный фронтенд‑стек.",
    "Week 16 — Git Basics": "Неделя 16 — Основы Git",
    "What is Git and GitHub": "Что такое Git и GitHub",
    "Repositories, commits, branches":
      "Репозитории, коммиты, ветки",
    "Cloning, pushing, pulling":
      "Клонирование, push и pull",
    "Create a repo for your projects":
      "Создать репозиторий для своих проектов",
    "Practice branching and merging":
      "Попрактиковаться в ветвлении и слиянии",
    "Week 17 — NPM, Packages & Scripts":
      "Неделя 17 — NPM, пакеты и скрипты",
    "Node.js and npm basics":
      "Основы Node.js и npm",
    "Installing and using packages":
      "Установка и использование пакетов",
    "npm scripts": "Скрипты npm",
    "Initialize a project with npm":
      "Инициализировать проект с помощью npm",
    "Add useful scripts to package.json":
      "Добавить полезные скрипты в package.json",
    "Week 18 — Bundlers & Dev Tools":
      "Неделя 18 — Бандлеры и dev‑инструменты",
    "Introduction to bundlers (webpack, Vite, etc.)":
      "Введение в бандлеры (webpack, Vite и др.)",
    "Development servers and hot reload":
      "Dev‑серверы и hot reload",
    "ESLint and Prettier basics":
      "Основы ESLint и Prettier",
    "Set up linting and formatting":
      "Настроить linting и форматирование",
    "Fix lint errors in a project":
      "Исправить ошибки линтера в проекте",
    "Week 19 — TypeScript Introduction":
      "Неделя 19 — Введение в TypeScript",
    "Why TypeScript": "Почему TypeScript",
    "Basic types and interfaces":
      "Базовые типы и интерфейсы",
    "Functions and generics basics":
      "Основы функций и дженериков",
    "Convert a JS file to TS":
      "Переписать JS‑файл на TS",
    "Type a small utility library":
      "Провести типизацию небольшой utility‑библиотеки",
    "Week 20 — Workflow & Collaboration":
      "Неделя 20 — Процессы и совместная работа",
    "Code reviews and pull requests":
      "Code review и pull request‑ы",
    "Branching strategies":
      "Стратегии ветвления",
    "Issue tracking basics":
      "Основы трекинга задач",
    "Open a PR on GitHub":
      "Открыть PR на GitHub",
    "Review and comment on a PR":
      "Провести review и оставить комментарии к PR",

    "Stage 5 — React": "Этап 5 — React",
    "Learn modern React for building component-based UIs.":
      "Изучить современный React для построения компонентных интерфейсов.",
    "Week 21 — React Basics":
      "Неделя 21 — Основы React",
    "What is React and JSX":
      "Что такое React и JSX",
    "Components and props":
      "Компоненты и пропсы",
    "State with useState":
      "Состояние с помощью useState",
    "Create a simple counter app":
      "Создать простое приложение‑счетчик",
    "Build a reusable button component":
      "Создать переиспользуемый компонент кнопки",
    "Week 22 — Lists, Forms & Events":
      "Неделя 22 — Списки, формы и события",
    "Rendering lists and keys":
      "Рендер списков и ключи",
    "Controlled components and forms":
      "Контролируемые компоненты и формы",
    "Event handling in React":
      "Обработка событий в React",
    "Build a todo app in React":
      "Создать todo‑приложение на React",
    "Add form validation":
      "Добавить валидацию форм",
    "Week 23 — Hooks & Effects":
      "Неделя 23 — Хуки и эффекты",
    "useEffect and lifecycle":
      "useEffect и жизненный цикл",
    "Fetching data in React":
      "Получение данных в React",
    "Custom hooks basics":
      "Основы кастомных хуков",
    "Build a data-fetching component":
      "Создать компонент, получающий данные",
    "Extract logic into a custom hook":
      "Вынести логику в кастомный хук",
    "Week 24 — Component Patterns & State":
      "Неделя 24 — Паттерны компонентов и состояние",
    "Lifting state up":
      "Подъём состояния (lifting state up)",
    "Context API basics":
      "Основы Context API",
    "Composition vs inheritance":
      "Композиция против наследования",
    "Refactor a component tree with context":
      "Отрефакторить дерево компонентов с контекстом",
    "Create a reusable modal component":
      "Создать переиспользуемый модальный компонент",
    "Week 25 — React Project":
      "Неделя 25 — React‑проект",
    "Plan a React SPA":
      "Спланировать React‑SPA",
    "Routing with React Router or Next":
      "Маршрутизация с React Router или Next",
    "State management and data fetching":
      "Управление состоянием и получение данных",
    "Ship a small React project":
      "Запустить небольшой React‑проект",
    "Deploy to a free hosting platform":
      "Задеплоить на бесплатный хостинг",

    "Stage 6 — Next.js & Production":
      "Этап 6 — Next.js и продакшен",
    "Use Next.js to build fullstack React apps.":
      "Использовать Next.js для создания fullstack‑приложений на React.",
    "Week 26 — Next.js Basics":
      "Неделя 26 — Основы Next.js",
    "Pages vs App Router concepts":
      "Концепции Pages и App Router",
    "Routing and file-based structure":
      "Маршрутизация и файловая структура",
    "Server vs client components":
      "Серверные и клиентские компоненты",
    "Create a basic Next.js app":
      "Создать базовое приложение на Next.js",
    "Build a few simple pages":
      "Сделать несколько простых страниц",
    "Week 27 — Data Fetching & APIs":
      "Неделя 27 — Получение данных и API",
    "Data fetching in Next.js (fetch, caching)":
      "Получение данных в Next.js (fetch, кэширование)",
    "Route handlers and APIs":
      "Route handler‑ы и API",
    "Environment variables and config":
      "Переменные окружения и конфигурация",
    "Build a Next.js page that calls an API":
      "Создать страницу Next.js, которая обращается к API",
    "Add loading and error states":
      "Добавить состояния загрузки и ошибок",
    "Week 28 — Auth & Middleware":
      "Неделя 28 — Авторизация и middleware",
    "Authentication concepts":
      "Основы аутентификации",
    "Middleware basics in Next.js":
      "Основы middleware в Next.js",
    "Protecting routes":
      "Защита маршрутов",
    "Set up simple auth flow (even mock)":
      "Настроить простой auth‑флоу (можно мок)",
    "Protect a dashboard route":
      "Защитить маршрут панели (dashboard)",
    "Week 29 — Performance & SEO":
      "Неделя 29 — Производительность и SEO",
    "Image optimization and next/image":
      "Оптимизация изображений и next/image",
    "Metadata and SEO in Next.js":
      "Метаданные и SEO в Next.js",
    "Code splitting and lazy loading":
      "Разделение кода и ленивые загрузки",
    "Optimize a page's performance":
      "Оптимизировать производительность страницы",
    "Add SEO metadata":
      "Добавить SEO‑метаданные",
    "Week 30 — Production & Deployment":
      "Неделя 30 — Продакшен и деплой",
    "Environment setup for production":
      "Настройка окружения для продакшена",
    "Logging and error monitoring basics":
      "Основы логирования и мониторинга ошибок",
    "Deploying to Vercel":
      "Деплой на Vercel",
    "Deploy a Next.js app to Vercel":
      "Задеплоить Next.js‑приложение на Vercel",
    "Test and monitor your deployed app":
      "Тестировать и мониторить задеплоенное приложение",
    "Week 31 — Next.js Project I":
      "Неделя 31 — Проект на Next.js I",
    "Define project scope and features":
      "Определить границы проекта и фичи",
    "Set up project structure":
      "Настроить структуру проекта",
    "Implement core pages and navigation":
      "Реализовать основные страницы и навигацию",
    "Implement core flows for the project":
      "Реализовать основные пользовательские потоки",
    "Commit and push regularly":
      "Регулярно делать commit и push",
    "Week 32 — Next.js Project II":
      "Неделя 32 — Проект на Next.js II",
    "Add advanced features (filters, search, etc.)":
      "Добавить продвинутые функции (фильтры, поиск и т. д.)",
    "Polish UI and UX":
      "Отполировать UI и UX",
    "Improve performance and accessibility":
      "Улучшить производительность и доступность",
    "Finish and deploy the project":
      "Доделать и задеплоить проект",
    "Write a README for your project":
      "Написать README для проекта",
    "Week 33 — Polish & Portfolio":
      "Неделя 33 — Полировка и портфолио",
    "Review all previous projects":
      "Просмотреть все предыдущие проекты",
    "Create a portfolio structure":
      "Создать структуру портфолио",
    "Write case studies for projects":
      "Написать case study по проектам",
    "Build a portfolio site":
      "Сделать сайт‑портфолио",
    "Publish portfolio online":
      "Опубликовать портфолио онлайн",
    "Week 34 — Interview Preparation":
      "Неделя 34 — Подготовка к собеседованиям",
    "Common frontend interview topics":
      "Типичные темы собеседований по фронтенду",
    "Behavioral interview preparation":
      "Подготовка к поведенческим вопросам",
    "Live coding practice":
      "Практика live‑coding",
    "Solve interview-style coding problems":
      "Решить задачи в формате собеседований",
    "Mock interview with a friend":
      "Провести пробное собеседование с другом",
    "Week 35 — Applications & Networking":
      "Неделя 35 — Отклики и нетворкинг",
    "Preparing your CV and LinkedIn":
      "Подготовка резюме и профиля LinkedIn",
    "Finding job opportunities":
      "Поиск вакансий",
    "Networking strategies":
      "Стратегии нетворкинга",
    "Apply to several junior roles":
      "Откликнуться на несколько junior‑вакансий",
    "Reach out to developers for feedback":
      "Написать разработчикам за фидбеком",
    "Week 36 — Review & Next Steps":
      "Неделя 36 — Подведение итогов и следующие шаги",
    "Review your learning journey":
      "Подвести итоги вашего обучения",
    "Identify strengths and gaps":
      "Определить сильные стороны и пробелы",
    "Plan next 6–12 months of learning":
      "Запланировать обучение на следующие 6–12 месяцев",
    "Write a learning retrospective":
      "Написать ретроспективу обучения",
    "Update portfolio and goals":
      "Обновить портфолио и цели"
  }
};

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocale] = useState<Locale>("en");

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t: (key: string) => messages[locale][key] ?? key
    }),
    [locale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useI18n = () => {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within I18nProvider");
  }
  return ctx;
};

