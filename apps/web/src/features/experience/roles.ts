interface Role {
  title: string
  place: string
  period?: string
  points?: string[]
}

export const currentRole: Role = {
  title: 'Founding Software Engineer',
  place: 'Tashita Software Security',
  period: 'May 2025 to present',
  points: [
    'Design and build the core platform of a cybersecurity product from the ground up.',
    'Own system design and delivery across backend, frontend and infrastructure.',
    'Integrate AI into the product and set up CI/CD, deployment and monitoring.',
  ],
}

export const roles: Role[] = [
  currentRole,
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
