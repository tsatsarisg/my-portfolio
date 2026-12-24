const CONTEXT = 'https://schema.org'

interface Person {
  name: string
  jobTitle: string
  employer: string
  url: string
  profiles: string[]
}

export function profilePage({ name, jobTitle, employer, url, profiles }: Person) {
  const person = { '@id': `${url}#person` }
  return {
    '@context': CONTEXT,
    '@graph': [
      { '@type': 'WebSite', '@id': `${url}#website`, name, url, publisher: person },
      { '@type': 'ProfilePage', '@id': url, url, isPartOf: { '@id': `${url}#website` }, mainEntity: person },
      {
        '@type': 'Person',
        ...person,
        name,
        jobTitle,
        url,
        sameAs: profiles,
        worksFor: { '@type': 'Organization', name: employer },
        knowsAbout: [
          'System Design',
          'Software Architecture',
          'Full-Stack Development',
          'DevOps',
          'AI Integration',
          'Domain-Driven Design',
          'TypeScript',
          'Node.js',
          'React',
        ],
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Athens University of Economics and Business' },
        address: { '@type': 'PostalAddress', addressLocality: 'Athens', addressCountry: 'GR' },
      },
    ],
  }
}

interface Article {
  title: string
  description: string
  published: string
  url: string
  author: { name: string; url: string }
}

export function blogPosting({ title, description, published, url, author }: Article) {
  return {
    '@context': CONTEXT,
    '@type': 'BlogPosting',
    headline: title,
    description,
    datePublished: published,
    url,
    mainEntityOfPage: url,
    author: { '@type': 'Person', '@id': `${author.url}#person`, ...author },
  }
}

/** JSON for a script element. Escaping "<" keeps the text from closing the element. */
export function scriptJson(data: object) {
  return JSON.stringify(data).replaceAll('<', String.raw`\u003c`)
}
