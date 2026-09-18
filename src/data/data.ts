export interface Book {
  slug: string;
  title: string;
  author: string;
  description: string;
  category: string;
  isbn: string;
}

export interface Project {
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  github: string | null; // null = private repository
}

export const projects: Project[] = [
  {
    title: "Agent Harness",
    tagline: "A mini agent runtime built to survive production",
    description:
      "The infrastructure layer around an LLM loop. Every model turn and tool call is a checkpointed, durable step backed by DBOS and Postgres — kill the process mid-run and it resumes where it stopped. A typed event log streams to a live inspector UI, privileged tools suspend the workflow until a human approves, and a supervisor mode fans out parallel read-only investigators.",
    tech: ["TypeScript", "DBOS", "PostgreSQL", "WebSockets", "React"],
    github: "https://github.com/tsatsarisg/agent-harness",
  },
  {
    title: "Toolwright",
    tagline: "A terminal AI agent built from first principles",
    description:
      "A general-purpose coding agent with no agent framework behind it — a custom streaming tool-calling loop on the Vercel AI SDK with an Ink terminal UI. Tiered approval gates anything with side effects, sessions persist to disk and resume, token-budget compaction keeps long conversations in context, and behaviour is regression-tested with single- and multi-turn evals.",
    tech: ["TypeScript", "Node.js", "Vercel AI SDK", "Ink", "Laminar"],
    github: "https://github.com/tsatsarisg/toolwright",
  },
  {
    title: "Auth Server",
    tagline: "A production-reference authentication service",
    description:
      "JWT authentication with refresh-token rotation and reuse detection, built as two bounded contexts — Identity and Authentication — whose one-way dependency is machine-enforced with lint rules. Every use case is a CQRS vertical slice, persistence swaps between Postgres and Mongo behind ports, and the key trade-offs are recorded as ADRs.",
    tech: ["NestJS", "TypeScript", "PostgreSQL", "MongoDB", "JWT"],
    github: "https://github.com/tsatsarisg/auth-server",
  },
  {
    title: "go-fit",
    tagline: "A production-shaped Go backend",
    description:
      "An HTTP service for users and workouts that shows what pragmatic Go looks like: bounded contexts with ports and adapters, typed IDs, a real auth model, graceful shutdown, embedded SQL migrations, structured logging, a multi-stage container build, and CI that gates merges.",
    tech: ["Go", "PostgreSQL", "Docker", "GitHub Actions"],
    github: "https://github.com/tsatsarisg/go-fit",
  },
  {
    title: "Soccer Tournaments",
    tagline: "A modular monolith in .NET 10",
    description:
      "An API for tournaments, teams, players, matches, and standings. Three bounded contexts live as separate class libraries with their own DbContexts and never reference each other — cross-module calls go through ports implemented in a thin composition-root host. Vertical slices with CQS and Result-typed commands throughout, paired with a Next.js web client.",
    tech: ["C#", ".NET 10", "EF Core", "PostgreSQL", "Next.js"],
    github: null,
  },
  {
    title: "Agrohands",
    tagline: "A job platform for agricultural work",
    description:
      "A full-stack platform connecting farm employers with seasonal workers — job postings, worker profiles, search and pagination, JWT auth. The Express backend applies CQRS, DDD, and the result pattern; the React front end and the whole system run containerized end to end.",
    tech: ["TypeScript", "Express", "React", "MongoDB", "Docker"],
    github: null,
  },
];

export const books: Book[] = [
  {
    slug: "learning-domain-driven-design",
    title: "Learning Domain-Driven Design",
    author: "Vlad Khononov",
    description:
      "A practical guide to connecting business strategy with software models, boundaries, and implementation choices.",
    category: "Architecture",
    isbn: "9781098100124",
  },
  {
    slug: "clean-code",
    title: "Clean Code",
    author: "Robert C. Martin",
    description:
      "A handbook of agile software craftsmanship that teaches how to write code that is easy to read, understand, and maintain.",
    category: "Programming",
    isbn: "978-0132350884",
  },
  {
    slug: "the-pragmatic-programmer",
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt, David Thomas",
    description:
      "A classic book offering practical advice for programmers to continuously improve their skills and adaptability.",
    category: "Programming",
    isbn: "978-0135957059",
  },
  {
    slug: "refactoring",
    title: "Refactoring",
    author: "Martin Fowler",
    description:
      "Explains how to improve existing codebases by incrementally refactoring without introducing bugs.",
    category: "Programming",
    isbn: "978-0134757599",
  },
  {
    slug: "clean-architecture",
    title: "Clean Architecture",
    author: "Robert C. Martin",
    description:
      "Guidelines on structuring software so that it is independent of frameworks, UI, databases, and external agents.",
    category: "Architecture",
    isbn: "978-0134494169",
  },
  {
    slug: "domain-driven-design",
    title: "Domain-Driven Design",
    author: "Eric Evans",
    description:
      "Explores how to tackle complex software by aligning code with domain knowledge through models and ubiquitous language.",
    category: "Architecture",
    isbn: "978-0321125217",
  },
  {
    slug: "designing-data-intensive-applications",
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    description:
      "A deep dive into the principles and trade-offs behind reliable, scalable, and maintainable data systems, covering storage, replication, partitioning, and distributed processing.",
    category: "Architecture",
    isbn: "978-1449373320",
  },
  {
    slug: "patterns-of-enterprise-application-architecture",
    title: "Patterns of Enterprise Application Architecture",
    author: "Martin Fowler",
    description:
      "Catalogues patterns used in enterprise applications to address common architectural challenges.",
    category: "Architecture",
    isbn: "978-0321127420",
  },
  {
    slug: "software-architecture-the-hard-parts",
    title: "Software Architecture: The Hard Parts",
    author: "Neal Ford, Mark Richards, Pramod Sadalage, Zhamak Dehghani",
    description:
      "A guide to navigating the toughest trade-offs in modern distributed architectures, covering decomposition, data ownership, and architectural decision records.",
    category: "Architecture",
    isbn: "978-1492086895",
  },
  {
    slug: "implementing-domain-driven-design",
    title: "Implementing Domain-Driven Design",
    author: "Vaughn Vernon",
    description:
      "A practical guide to applying Domain-Driven Design principles with real-world examples and modern practices.",
    category: "Architecture",
    isbn: "978-0321834577",
  },
  {
    slug: "head-first-design-patterns",
    title: "Head First Design Patterns",
    author: "Eric Freeman, Elisabeth Robson",
    description:
      "An engaging introduction to design patterns using a visually rich, conversational style.",
    category: "Design Patterns",
    isbn: "978-1492078005",
  },
  {
    slug: "test-driven-development-by-example",
    title: "Test Driven Development: By Example",
    author: "Kent Beck",
    description:
      "Introduces TDD by demonstrating how writing tests first leads to cleaner, more reliable code.",
    category: "Testing",
    isbn: "978-0321146534",
  },
  {
    slug: "strategic-monoliths-and-microservices",
    title: "Strategic Monoliths and Microservices",
    author: "Vaughn Vernon, Tomasz Jaskula",
    description:
      "Explores how to evolve software architectures intentionally, using monoliths and microservices strategically.",
    category: "Architecture",
    isbn: "978-0137355467",
  },
  {
    slug: "nodejs-design-patterns",
    title: "Node.js Design Patterns",
    author: "Mario Casciaro, Luciano Mammino",
    description:
      "Shows how to write scalable and maintainable Node.js applications using proven design patterns.",
    category: "Backend",
    isbn: "978-1839214110",
  },
  {
    slug: "scrum",
    title: "Scrum: The Art of Doing Twice the Work in Half the Time",
    author: "Jeff Sutherland",
    description:
      "A look into the Scrum methodology, showing how it can dramatically increase productivity and team collaboration.",
    category: "Agile",
    isbn: "978-0385346450",
  },
  {
    slug: "elegant-objects",
    title: "Elegant Objects",
    author: "Yegor Bugayenko",
    description:
      "Challenges conventional OOP practices and promotes a more elegant, object-oriented approach.",
    category: "Object-Oriented Design",
    isbn: "978-1519166915",
  },
];
