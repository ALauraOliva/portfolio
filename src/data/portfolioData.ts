import {
  OtherProjectItem,
  ProjectItem,
  TechCategory,
  TechItem,
  TimelineEntry,
} from "../types/portfolio";

export const profileData = {
  name: "Andrea Laura",
  logo: "< al />",
  ringText: "andrea laura | andrea laura | ",
  photo: "/static/myPhoto.jpg",
  email: "andrea_carol00@hotmail.com",
  linkedinUrl: "https://www.linkedin.com/in/andrea-laura-99604a275/",
  githubUrl: "https://github.com/ALauraOliva",
  cv: {
    "en-US": {
      href: "/static/Docs/CV_Andrea_Laura_FullStack_EN.pdf",
      downloadName: "CV_Andrea_Laura_FullStack_EN.pdf",
    },
    "es-ES": {
      href: "/static/Docs/CV_Andrea_Laura_FullStack_ES.pdf",
      downloadName: "CV_Andrea_Laura_FullStack_ES.pdf",
    },
  },
};

export const techCategoriesOrder: TechCategory[] = [
  "frontend",
  "tools",
  "backend",
  "databases",
];

export const techStackData: TechItem[] = [
  // Frontend
  { id: "react", name: "React", category: "frontend", iconPath: "/static/svg/reactIcon.svg" },
  { id: "nextjs", name: "Next.js", category: "frontend" },
  { id: "typescript", name: "TypeScript", category: "frontend" },
  { id: "javascript", name: "JavaScript (ES6+)", category: "frontend" },
  { id: "tailwind", name: "Tailwind CSS", category: "frontend", iconPath: "/static/svg/tailwindcss.svg" },
  { id: "tanstack-query", name: "TanStack Query", category: "frontend" },
  { id: "redux", name: "Redux", category: "frontend", iconPath: "/static/svg/reduxIcon.svg" },
  { id: "watermelondb", name: "WatermelonDB", category: "frontend" },
  { id: "formik", name: "Formik & Yup", category: "frontend" },
  { id: "html", name: "HTML5", category: "frontend" },
  { id: "css", name: "CSS3", category: "frontend" },
  { id: "sass", name: "Sass", category: "frontend", iconPath: "/static/svg/sassIcon.svg" },

  // Backend
  { id: "nodejs", name: "Node.js", category: "backend" },
  { id: "express", name: "Express", category: "backend", iconPath: "/static/svg/expressIcon.svg" },
  { id: "dotnet", name: "C# / .NET", category: "backend" },
  { id: "rest-apis", name: "REST APIs", category: "backend" },
  { id: "spring-boot", name: "Spring Boot", category: "backend" },

  // Databases
  { id: "postgresql", name: "PostgreSQL", category: "databases" },
  { id: "sqlserver", name: "SQL Server", category: "databases" },
  { id: "mysql", name: "MySQL", category: "databases" },

  // Tools & DevOps
  { id: "git", name: "Git", category: "tools", iconPath: "/static/svg/gitIcon.svg" },
  { id: "github", name: "GitHub", category: "tools", iconPath: "/static/svg/githubIcon.svg" },
  { id: "docker", name: "Docker", category: "tools", iconPath: "/static/svg/docker.svg" },
  { id: "kubernetes", name: "Kubernetes", category: "tools" },
  { id: "aws", name: "AWS", category: "tools" },
  { id: "jest", name: "Jest", category: "tools" },
  { id: "cypress", name: "Cypress", category: "tools" },
  { id: "storybook", name: "Storybook", category: "tools" },
  { id: "jira", name: "Jira", category: "tools" },
  { id: "solid", name: "SOLID", category: "tools", iconPath: "/static/svg/solid-principles.svg" },
  { id: "scrum", name: "Scrum", category: "tools", iconPath: "/static/svg/scrumIcon.svg" },
];

export const timelineData: TimelineEntry[] = [
  {
    id: "controla",
    type: "work",
    isCurrent: true,
    period: {
      "en-US": "Nov 2025 – Present",
      "es-ES": "Nov 2025 – Presente",
    },
    role: {
      "en-US": "Full-Stack / Frontend Developer",
      "es-ES": "Desarrolladora Full-Stack / Frontend",
    },
    organization: "Controla",
    location: {
      "en-US": "Freelance · Remote",
      "es-ES": "Freelance · Remoto",
    },
    description: {
      "en-US":
        "Technical lead and architect of a production-grade Offline-First SaaS POS & Mini-ERP web application, ensuring zero data loss and uninterrupted retail operations.",
      "es-ES":
        "Líder técnica y arquitecta de una aplicación web SaaS POS & Mini-ERP Offline-First en producción, garantizando cero pérdida de datos y operación continua en comercios.",
    },
    highlights: {
      "en-US": [
        "Engineered an Offline-First architecture using React, TypeScript, Vite PWA, and custom Service Workers for background sync and offline asset caching.",
        "Implemented local persistence with WatermelonDB, delta synchronization, and queue-based retry mechanisms for pending transactions upon network restoration.",
        "Architected and integrated a .NET (C#) backend following Clean Architecture and DDD, secured with JWT authentication and Role-Based Access Control (RBAC).",
        "Built inventory/Kardex tracking, multi-branch sales & employee modules, SUNAT electronic invoicing workflows, Formik/Yup validations, and dynamic Excel reports with TanStack Query.",
      ],
      "es-ES": [
        "Desarrollé una arquitectura Offline-First con React, TypeScript, Vite PWA y Service Workers personalizados para sincronización en segundo plano y caché de recursos.",
        "Implementé persistencia local con WatermelonDB, sincronización por deltas y mecanismos de reintento basados en colas al restablecerse la conexión.",
        "Diseñé e integré un backend en .NET (C#) bajo Clean Architecture y DDD, protegiendo endpoints y estado local con JWT y control de acceso basado en roles (RBAC).",
        "Construí módulos de inventario/Kardex, gestión multitienda de ventas y colaboradores, facturación electrónica SUNAT, validaciones con Formik/Yup y reportes dinámicos en Excel con TanStack Query.",
      ],
    },
  },
  {
    id: "codetogether",
    type: "work",
    period: {
      "en-US": "Mar 2024 – Oct 2025",
      "es-ES": "Mar 2024 – Oct 2025",
    },
    role: {
      "en-US": "Software Developer",
      "es-ES": "Software Developer",
    },
    organization: "CodeTogether Inc.",
    location: {
      "en-US": "USA · Remote",
      "es-ES": "USA · Remoto",
    },
    description: {
      "en-US":
        "Modernized the CodeTogether product dashboard by building scalable frontend modules with React, Next.js, and TypeScript, migrating legacy code to SOLID architectures.",
      "es-ES":
        "Modernicé el dashboard del producto CodeTogether construyendo módulos frontend escalables con React, Next.js y TypeScript, migrando código legado hacia arquitecturas SOLID.",
    },
    highlights: {
      "en-US": [
        "Collaborated with UX designers on the dashboard architecture redesign and contributed to a shared UI component library documented in Storybook.",
        "Built dashboard modules to visualize engineering metrics and product insights, and maintained the product documentation website.",
        "Executed component and E2E feature testing with Jest and Cypress, and validated setup environments using Docker, Kubernetes, and Ngrok.",
        "Debugged API flows and integrations alongside backend engineers working with Spring Boot (Java) in agile Jira/GitHub sprints.",
      ],
      "es-ES": [
        "Participé junto a diseñadores UX en el rediseño de la arquitectura del dashboard y contribuí a una biblioteca compartida de componentes documentada en Storybook.",
        "Construí módulos para visualizar métricas de ingeniería e insights del producto, y apoyé el mantenimiento del sitio de documentación.",
        "Realicé pruebas de componentes y funcionalidades con Jest y Cypress, y probé entornos de instalación con Docker, Kubernetes y Ngrok.",
        "Colaboré con el equipo backend (Spring Boot / Java) depurando flujos de APIs e integraciones en sprints ágiles con Jira y GitHub.",
      ],
    },
  },
  {
    id: "henry",
    type: "education",
    period: {
      "en-US": "May 2023 – Sep 2023",
      "es-ES": "May 2023 – Sep 2023",
    },
    role: {
      "en-US": "Full Stack Web Developer",
      "es-ES": "Full Stack Web Developer",
    },
    organization: "Soy Henry Bootcamp",
    location: {
      "en-US": "Remote",
      "es-ES": "Remoto",
    },
    description: {
      "en-US":
        "Intensive 800+ hour Full Stack program building end-to-end web applications with React, Redux, Node.js, Express, and PostgreSQL under Scrum.",
      "es-ES":
        "Programa intensivo Full Stack (+800 horas) construyendo aplicaciones web completas con React, Redux, Node.js, Express y PostgreSQL bajo Scrum.",
    },
    highlights: {
      "en-US": [
        "Completed four comprehensive full-stack projects and stood out by winning internal web development competitions.",
      ],
      "es-ES": [
        "Completé cuatro proyectos integrales full-stack y destaqué ganando competencias internas de desarrollo web.",
      ],
    },
  },
  {
    id: "incalpaca",
    type: "work",
    period: {
      "en-US": "Mar 2022 – Dec 2022",
      "es-ES": "Mar 2022 – Dic 2022",
    },
    role: {
      "en-US": "Systems Analyst / Developer",
      "es-ES": "Analista de Sistemas / Desarrolladora",
    },
    organization: "Incalpaca",
    location: {
      "en-US": "Arequipa, Peru",
      "es-ES": "Arequipa, Perú",
    },
    description: {
      "en-US":
        "Developed and maintained internal enterprise systems supporting production and administrative workflows across operational areas.",
      "es-ES":
        "Desarrollé y mantuve sistemas empresariales internos para distintas áreas operativas, incluyendo procesos de producción y flujos administrativos.",
    },
    highlights: {
      "en-US": [
        "Built and enhanced GeneXus modules, designed and optimized MySQL queries for operational reporting, and created internal web tools with HTML, CSS, and JavaScript (including automated email notifications).",
        "Collaborated directly with department stakeholders to gather requirements, run production validation tests, and support user adoption.",
      ],
      "es-ES": [
        "Construí y optimicé módulos en GeneXus, consultas MySQL para reportes operativos y herramientas web internas con HTML, CSS y JavaScript (con envío automático de correos).",
        "Colaboré directamente con responsables de área para levantar requerimientos, validar sistemas en producción y brindar capacitación a usuarios.",
      ],
    },
  },
  {
    id: "dla",
    type: "work",
    period: {
      "en-US": "Apr 2021 – Nov 2021",
      "es-ES": "Abr 2021 – Nov 2021",
    },
    role: {
      "en-US": "Programmer Analyst",
      "es-ES": "Analista Programadora",
    },
    organization: "De Larrobla & Asociados (DL&A)",
    location: {
      "en-US": "Financial Software · Remote",
      "es-ES": "Software Bancario · Remoto",
    },
    description: {
      "en-US":
        "Developed and maintained core banking functionalities using GeneXus within the Bantotal platform for financial institutions such as Sabadell and BMM.",
      "es-ES":
        "Participé en el desarrollo y mantenimiento de funcionalidades de sistemas bancarios con GeneXus dentro de la plataforma Bantotal para bancos como Sabadell y BMM.",
    },
    highlights: {
      "en-US": [
        "Tested banking service integrations using SOAPUI and XML, queried financial data in AS400 environments, and delivered technical documentation and client demos under Scrum.",
      ],
      "es-ES": [
        "Probé integraciones bancarias con SOAPUI y XML, gestioné consultas en entornos AS400 y realicé documentación y presentaciones técnicas a clientes bajo Scrum.",
      ],
    },
  },
  {
    id: "ucsm",
    type: "education",
    period: {
      "en-US": "2017 – 2021",
      "es-ES": "2017 – 2021",
    },
    role: {
      "en-US": "B.Sc. in Systems Engineering",
      "es-ES": "Bachiller en Ingeniería de Sistemas",
    },
    organization: "Universidad Católica de Santa María",
    location: {
      "en-US": "Arequipa, Peru · GPA 16.59 / 20",
      "es-ES": "Arequipa, Perú · Promedio 16.59 / 20",
    },
    description: {
      "en-US":
        "Graduated in Systems Engineering with strong foundations in software architecture, databases, and Cisco CCNA networking (Routing & Switching).",
      "es-ES":
        "Graduada en Ingeniería de Sistemas con sólida base en arquitectura de software, bases de datos y redes Cisco CCNA (Routing & Switching).",
    },
    highlights: {
      "en-US": [],
      "es-ES": [],
    },
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: "controla",
    slug: "Controla",
    name: "Controla",
    date: {
      "en-US": "Nov 2025 – Present",
      "es-ES": "Nov 2025 – Presente",
    },
    roles: {
      "en-US": ["Full-Stack", "Technical Lead", "Offline-First Architecture"],
      "es-ES": ["Full-Stack", "Liderazgo Técnico", "Arquitectura Offline-First"],
    },
    isPrivateRepo: true,
    summary: {
      "en-US":
        "Production Offline-First SaaS POS & Mini-ERP built for retail businesses to manage sales, inventory/Kardex, and SUNAT electronic invoicing without relying on constant internet connectivity.",
      "es-ES":
        "SaaS POS & Mini-ERP Offline-First en producción diseñado para comercios que necesitan gestionar ventas, inventario/Kardex y facturación electrónica SUNAT sin depender de conexión permanente a internet.",
    },
    details: {
      "en-US":
        "Built with React, TypeScript, Vite PWA, custom Service Workers, and WatermelonDB for local-first persistence with delta sync and queue-based retries. Features multi-branch cash & staff management, real-time Kardex stock movements, Formik/Yup validations, dynamic Excel reports, and a .NET Clean Architecture / DDD backend secured with JWT and RBAC.",
      "es-ES":
        "Desarrollado con React, TypeScript, Vite PWA, Service Workers personalizados y WatermelonDB para persistencia local con sincronización por deltas y reintentos en cola. Incluye gestión multitienda de caja y colaboradores, movimientos de Kardex en tiempo real, validaciones con Formik/Yup, reportes en Excel y un backend en .NET con Clean Architecture / DDD asegurado con JWT y RBAC.",
    },
    techStack: [
      "React",
      "TypeScript",
      "Vite PWA",
      "WatermelonDB",
      "TanStack Query",
      "Tailwind CSS",
      "C# / .NET",
      "PostgreSQL",
      "JWT & RBAC",
      "SUNAT",
    ],
    images: {
      primary: "/static/controla1.webp",
      secondary: "/static/controla2.webp",
      altPrimary: {
        "en-US": "Controla mobile control panel showing sales and electronic invoicing metrics",
        "es-ES": "Panel de control móvil de Controla con métricas de ventas y facturación electrónica",
      },
      altSecondary: {
        "en-US": "Controla tablet interface showing product catalog and offline sync status",
        "es-ES": "Interfaz de Controla en tablet mostrando catálogo de productos y sincronización offline",
      },
    },
    theme: {
      background: "#152036",
      heading: "#9AB4FF",
      accent: "#34D399",
      text: "#E8EEF8",
    },
  },
  {
    id: "imagegrid",
    slug: "ImageGrid",
    name: "ImageGrid",
    date: {
      "en-US": "2024",
      "es-ES": "2024",
    },
    roles: {
      "en-US": ["Front-End", "Motion & UI Design"],
      "es-ES": ["Front-End", "Diseño UI y Animaciones"],
    },
    githubUrl: "https://github.com/ALauraOliva/image-gallery-next",
    deployUrl: "https://imagegrid-bice.vercel.app",
    summary: {
      "en-US":
        "Minimalist visual image gallery crafted with Next.js 14, TypeScript, Tailwind CSS, GSAP, and the Unsplash API for curated high-resolution photography.",
      "es-ES":
        "Galería de imágenes minimalista creada con Next.js 14, TypeScript, Tailwind CSS, GSAP y la API de Unsplash para explorar fotografía en alta resolución.",
    },
    details: {
      "en-US":
        "Designed around clean visual rhythm, smooth GSAP entrance/scroll animations, responsive masonry-style grid layouts, and optimized image loading via Next.js App Router and TypeScript.",
      "es-ES":
        "Diseñada con una jerarquía visual limpia, animaciones fluidas de entrada con GSAP, grillas responsivas y carga optimizada de imágenes aprovechando Next.js App Router y TypeScript.",
    },
    techStack: [
      "Next.js 14",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "GSAP",
      "Unsplash API",
    ],
    images: {
      primary: "/static/imagegrid1.webp",
      secondary: "/static/imagegrid2.webp",
      altPrimary: {
        "en-US": "ImageGrid mobile view showing minimalist talent gallery",
        "es-ES": "Vista móvil de ImageGrid mostrando la galería minimalista",
      },
      altSecondary: {
        "en-US": "ImageGrid tablet view with curated photography preview",
        "es-ES": "Vista tablet de ImageGrid con vista previa de fotografía",
      },
    },
    theme: {
      background: "#6F9B87",
      heading: "#F4F4F2",
      accent: "#2F3E37",
      text: "#F4F4F2",
    },
  },
  {
    id: "space-tourism",
    slug: "SpaceTourism",
    name: "Space Tourism",
    date: {
      "en-US": "2024",
      "es-ES": "2024",
    },
    roles: {
      "en-US": ["Front-End", "Interactive Experience"],
      "es-ES": ["Front-End", "Experiencia Interactiva"],
    },
    githubUrl: "https://github.com/ALauraOliva/space-tourism-website",
    deployUrl: "https://space-tourism-project-omega.vercel.app",
    summary: {
      "en-US":
        "Interactive multi-page Space Tourism web experience built with Next.js 14, TypeScript, Tailwind CSS, and GSAP animations (Frontend Mentor challenge).",
      "es-ES":
        "Experiencia web multipágina interactiva de turismo espacial desarrollada con Next.js 14, TypeScript, Tailwind CSS y animaciones GSAP (reto de Frontend Mentor).",
    },
    details: {
      "en-US":
        "Features dedicated interactive routes for Destinations, Crew, and Technology with choreographed GSAP transitions, accessible keyboard/tab controls, and pixel-accurate responsive layouts across mobile, tablet, and desktop.",
      "es-ES":
        "Incluye rutas interactivas para Destinos, Tripulación y Tecnología con transiciones coreografiadas en GSAP, controles accesibles por pestañas y diseño responsivo fiel para móvil, tablet y escritorio.",
    },
    techStack: [
      "Next.js 14",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "GSAP",
    ],
    images: {
      primary: "/static/spacetourism1.webp",
      secondary: "/static/spacetourism2.webp",
      altPrimary: {
        "en-US": "Space Tourism mobile view on the Destinations page",
        "es-ES": "Vista móvil de Space Tourism en la sección de Destinos",
      },
      altSecondary: {
        "en-US": "Space Tourism tablet view on the Crew page",
        "es-ES": "Vista tablet de Space Tourism en la sección de Tripulación",
      },
    },
    theme: {
      background: "#0B0D17",
      heading: "#D0D6F9",
      accent: "#FFFFFF",
      text: "#F2F4FF",
    },
  },
];

export const otherProjectsData: OtherProjectItem[] = [
  {
    id: "greenland",
    name: "GreenLand",
    year: "2023",
    description: {
      "en-US":
        "Full-stack e-commerce platform with Google OAuth, wishlist, shopping cart, Mercado Pago checkout, and an admin dashboard for product and sales management.",
      "es-ES":
        "Plataforma e-commerce full-stack con login de Google, lista de deseos, carrito, pagos con Mercado Pago y panel de administración de productos y ventas.",
    },
    techStack: ["React", "Redux", "Node.js", "Express", "PostgreSQL", "Firebase"],
    images: ["/static/GreenLand1.webp", "/static/GreenLand2.webp"],
    theme: {
      background: "#75a984",
      heading: "#d0e0d5",
      accent: "#f2e8d5",
      text: "#f2e8d5",
    },
  },
  {
    id: "rick-and-morty",
    name: "Rick and Morty",
    year: "2023",
    description: {
      "en-US":
        "Single Page Application consuming the Rick and Morty API with dynamic character search, multi-criteria filtering, sorting, and database persistence.",
      "es-ES":
        "Aplicación SPA conectada a la API de Rick and Morty con búsqueda dinámica, filtros por género y especie, ordenamiento y persistencia en base de datos.",
    },
    techStack: ["React", "Redux", "Node.js", "Express", "PostgreSQL", "Sequelize"],
    images: ["/static/rickandmorty1.webp", "/static/rickandmorty2.webp"],
    theme: {
      background: "#42b4ca",
      heading: "#bbd93d",
      accent: "#f2e8d5",
      text: "#f2e8d5",
    },
  },
  {
    id: "pokedex",
    name: "Pokedex",
    year: "2023",
    description: {
      "en-US":
        "Interactive Pokémon explorer SPA featuring type and attack sorting, custom Pokémon creation forms, and persistent favorites stored in PostgreSQL.",
      "es-ES":
        "SPA interactiva de Pokémon con filtros por tipo y nivel de ataque, formulario de creación personalizada y favoritos persistidos en PostgreSQL.",
    },
    techStack: ["React", "Redux", "Node.js", "Express", "PostgreSQL", "Sequelize"],
    images: ["/static/pokemon1.webp", "/static/pokemon2.webp"],
    theme: {
      background: "#c01e2e",
      heading: "#f2e8d5",
      accent: "#2e6cb4",
      text: "#f2e8d5",
    },
  },
  {
    id: "portfolio-v1",
    name: "Portfolio v1",
    year: "2023",
    description: {
      "en-US":
        "First edition of my personal portfolio crafted with React, pure Sass animations, custom CSS transitions, and bilingual support.",
      "es-ES":
        "Primera edición de mi portafolio personal construida con React, animaciones en Sass puro, transiciones CSS y soporte bilingüe.",
    },
    techStack: ["React", "Sass", "JavaScript", "Vite", "EmailJS"],
    images: ["/static/portfolio1.webp", "/static/portfolio2.webp"],
    theme: {
      background: "#f26457",
      heading: "#f2e8d5",
      accent: "#0c3a4d",
      text: "#f2e8d5",
    },
  },
];
