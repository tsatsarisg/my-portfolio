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
