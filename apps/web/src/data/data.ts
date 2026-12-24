export interface Book {
  slug: string
  title: string
  author: string
  description: string
  isbn: string
}

export interface Project {
  title: string
  summary: string
  stack: string
  links: { label: string; href: string }[] // empty = private repository
}

export interface FeaturedProject extends Project {
  description: string
}

export const featuredProjects: FeaturedProject[] = [
  {
    title: 'Agrohands',
    summary: 'Hiring platform connecting farm employers with seasonal workers.',
    description:
      'Designed and built end to end: job posting, applications and two-way hiring confirmation in Greek and English. Domain-driven backend with CQRS, plus infrastructure as code, CI and monitoring.',
    stack: 'TypeScript, NestJS, React, TanStack Start, MongoDB, Docker, Kubernetes, Terraform',
    links: [],
  },
  {
    title: 'PocketMath',
    summary: 'Greek tax calculator for employees, freelancers and company owners.',
    description:
      'Compares take-home income across employment, sole proprietorship and company structures. Runs entirely in the browser, with a tested calculation engine and Greek and English support.',
    stack: 'TypeScript, Next.js, React, Zod',
    links: [
      { label: 'Open the calculator', href: 'https://tsatsarisg.github.io/pocketmath/' },
      { label: 'Source', href: 'https://github.com/tsatsarisg/pocketmath' },
    ],
  },
  {
    title: 'Agent Harness',
    summary: 'Runtime for multi-agent AI workflows that survive restarts.',
    description:
      'Built durable execution, agent handoffs, tool calling and human approval steps, with a live inspector for following each run.',
    stack: 'TypeScript, OpenAI, DBOS, PostgreSQL, React',
    links: [],
  },
  {
    title: 'Toolwright',
    summary: 'AI coding agent for the terminal.',
    description:
      'Reads and edits code, runs shell commands with user approval, and resumes saved sessions. Works with OpenAI and local models.',
    stack: 'TypeScript, Node.js, Vercel AI SDK, Ink',
    links: [{ label: 'Source', href: 'https://github.com/tsatsarisg/toolwright' }],
  },
]

export const otherProjects: Project[] = [
  {
    title: 'Soccer Tournaments',
    summary:
      'Tournament management app for teams, players, matches and standings, built as a modular monolith with domain-driven design.',
    stack: 'C#, .NET 10, PostgreSQL, Next.js, TypeScript',
    links: [],
  },
  {
    title: 'Auth Server',
    summary:
      'Authentication service with JWT sessions, refresh token rotation and reuse detection. Later ported to Rust.',
    stack: 'NestJS, TypeScript, Rust, PostgreSQL, MongoDB',
    links: [
      { label: 'NestJS source', href: 'https://github.com/tsatsarisg/auth-server' },
      { label: 'Rust source', href: 'https://github.com/tsatsarisg/auth-server-rust' },
    ],
  },
  {
    title: 'go-fit',
    summary: 'REST API for managing users and workouts, with authentication and a ports-and-adapters architecture.',
    stack: 'Go, PostgreSQL, Docker',
    links: [{ label: 'Source', href: 'https://github.com/tsatsarisg/go-fit' }],
  },
  {
    title: 'React Date Pickers',
    summary: 'Headless, accessible date picker library with full keyboard navigation and no runtime dependencies.',
    stack: 'TypeScript, React, Storybook',
    links: [{ label: 'Source', href: 'https://github.com/tsatsarisg/react-date-pickers' }],
  },
]

export const books: Book[] = [
  {
    slug: 'learning-domain-driven-design',
    title: 'Learning Domain-Driven Design',
    author: 'Vlad Khononov',
    description:
      'A practical guide to connecting business strategy with software models, boundaries, and implementation choices.',
    isbn: '9781098100124',
  },
  {
    slug: 'clean-code',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    description:
      'A handbook of agile software craftsmanship that teaches how to write code that is easy to read, understand, and maintain.',
    isbn: '978-0132350884',
  },
  {
    slug: 'the-pragmatic-programmer',
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt, David Thomas',
    description:
      'A classic book offering practical advice for programmers to continuously improve their skills and adaptability.',
    isbn: '978-0135957059',
  },
  {
    slug: 'refactoring',
    title: 'Refactoring',
    author: 'Martin Fowler',
    description: 'Explains how to improve existing codebases by incrementally refactoring without introducing bugs.',
    isbn: '978-0134757599',
  },
  {
    slug: 'clean-architecture',
    title: 'Clean Architecture',
    author: 'Robert C. Martin',
    description:
      'Guidelines on structuring software so that it is independent of frameworks, UI, databases, and external agents.',
    isbn: '978-0134494169',
  },
  {
    slug: 'domain-driven-design',
    title: 'Domain-Driven Design',
    author: 'Eric Evans',
    description:
      'Explores how to tackle complex software by aligning code with domain knowledge through models and ubiquitous language.',
    isbn: '978-0321125217',
  },
  {
    slug: 'designing-data-intensive-applications',
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    description:
      'A deep dive into the principles and trade-offs behind reliable, scalable, and maintainable data systems, covering storage, replication, partitioning, and distributed processing.',
    isbn: '978-1449373320',
  },
  {
    slug: 'patterns-of-enterprise-application-architecture',
    title: 'Patterns of Enterprise Application Architecture',
    author: 'Martin Fowler',
    description: 'Catalogues patterns used in enterprise applications to address common architectural challenges.',
    isbn: '978-0321127420',
  },
  {
    slug: 'software-architecture-the-hard-parts',
    title: 'Software Architecture: The Hard Parts',
    author: 'Neal Ford, Mark Richards, Pramod Sadalage, Zhamak Dehghani',
    description:
      'A guide to navigating the toughest trade-offs in modern distributed architectures, covering decomposition, data ownership, and architectural decision records.',
    isbn: '978-1492086895',
  },
  {
    slug: 'implementing-domain-driven-design',
    title: 'Implementing Domain-Driven Design',
    author: 'Vaughn Vernon',
    description:
      'A practical guide to applying Domain-Driven Design principles with real-world examples and modern practices.',
    isbn: '978-0321834577',
  },
  {
    slug: 'head-first-design-patterns',
    title: 'Head First Design Patterns',
    author: 'Eric Freeman, Elisabeth Robson',
    description: 'An engaging introduction to design patterns using a visually rich, conversational style.',
    isbn: '978-1492078005',
  },
  {
    slug: 'test-driven-development-by-example',
    title: 'Test Driven Development: By Example',
    author: 'Kent Beck',
    description: 'Introduces TDD by demonstrating how writing tests first leads to cleaner, more reliable code.',
    isbn: '978-0321146534',
  },
  {
    slug: 'strategic-monoliths-and-microservices',
    title: 'Strategic Monoliths and Microservices',
    author: 'Vaughn Vernon, Tomasz Jaskula',
    description:
      'Explores how to evolve software architectures intentionally, using monoliths and microservices strategically.',
    isbn: '978-0137355467',
  },
  {
    slug: 'nodejs-design-patterns',
    title: 'Node.js Design Patterns',
    author: 'Mario Casciaro, Luciano Mammino',
    description: 'Shows how to write scalable and maintainable Node.js applications using proven design patterns.',
    isbn: '978-1839214110',
  },
  {
    slug: 'scrum',
    title: 'Scrum: The Art of Doing Twice the Work in Half the Time',
    author: 'Jeff Sutherland',
    description:
      'A look into the Scrum methodology, showing how it can dramatically increase productivity and team collaboration.',
    isbn: '978-0385346450',
  },
  {
    slug: 'elegant-objects',
    title: 'Elegant Objects',
    author: 'Yegor Bugayenko',
    description: 'Challenges conventional OOP practices and promotes a more elegant, object-oriented approach.',
    isbn: '978-1519166915',
  },
]

export interface Role {
  title: string
  place: string
  period?: string
  points?: string[]
}

export const roles: Role[] = [
  {
    title: 'Founding Software Engineer',
    place: 'Tashita Software Security',
    period: 'May 2025 to present',
    points: [
      'Design and build the core platform of a cybersecurity product from the ground up.',
      'Own system design and delivery across backend, frontend and infrastructure.',
      'Integrate AI into the product and set up CI/CD, deployment and monitoring.',
    ],
  },
  {
    title: 'Software Engineer',
    place: 'Hellenic Republic Ministry of National Defence',
    period: 'Oct 2024 to Sep 2025',
    points: [
      'Maintained internal applications used by ministry staff, resolving production bugs and improving reliability.',
      'Extended an internal LLM chatbot through prompt and backend changes. Improved caching and containerisation across internal systems.',
    ],
  },
  {
    title: 'Full Stack Software Engineer',
    place: 'Upstream',
    period: 'Apr 2022 to Oct 2024',
    points: [
      'Built and shipped features across the stack for GROW, Upstream’s mobile marketing automation platform. Delivered campaign creation workflows, SMS automation, lead management, third-party API integrations, and analytics dashboards.',
      'Took features from technical investigation and solution design through implementation and production deployment. Contributed to architectural decisions and code reviews, with a focus on maintainable code and practical solutions.',
      'Introduced domain-driven design and test-driven development practices.',
    ],
  },
  {
    title: 'B.Sc. Informatics',
    place: 'Athens University of Economics & Business',
  },
]
