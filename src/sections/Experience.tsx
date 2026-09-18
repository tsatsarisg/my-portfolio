const experiences = [
  {
    title: "Founding Backend Engineer",
    company: "Tashita Software Security",
    period: "May 2025 — Present",
    bullets: ["Building core backend infrastructure from the ground up for a cybersecurity SaaS startup."],
  },
  {
    title: "Software Engineer",
    company: "Hellenic Republic Ministry of National Defence",
    period: "Oct 2024 — Sep 2025",
    bullets: [
      "Maintained internal applications used by ministry staff, resolving production bugs and improving reliability.",
      "Extended an internal LLM chatbot through prompt and backend changes. Improved caching and containerisation across internal systems.",
    ],
  },
  {
    title: "Full Stack Software Engineer",
    company: "Upstream",
    period: "Apr 2022 — Oct 2024",
    bullets: [
      "Owned features from architecture to deployment for a SaaS platform covering SMS campaigns, lead tracking, and event analytics.",
      "Delivered API integrations, reporting dashboards, and visitor tracking for enterprise clients.",
      "Introduced domain-driven design and test-driven development practices, and contributed to architecture reviews and code reviews.",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="border-t py-16 sm:py-20">
      <h2 className="section-title">Experience</h2>
      <div className="mt-10 space-y-10">
        {experiences.map((experience) => (
          <article key={experience.company} className="grid gap-3 sm:grid-cols-[11rem_1fr] sm:gap-8">
            <p className="pt-1 text-sm text-muted-foreground">{experience.period}</p>
            <div>
              <h3 className="text-lg font-semibold tracking-tight">{experience.title}</h3>
              <p className="mt-1 text-sm text-primary">{experience.company}</p>
              <ul className="mt-4 space-y-3 text-muted-foreground">
                {experience.bullets.map((bullet) => <li key={bullet} className="leading-relaxed">{bullet}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
