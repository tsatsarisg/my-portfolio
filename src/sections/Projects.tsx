import { projects } from "@/data/data";

const selected = [
  {
    title: "Agent Harness",
    problem: "An agent runtime that can resume interrupted work.",
    decision: "Each model turn and tool call is a durable step backed by DBOS and Postgres. A live inspector exposes the event log; privileged tools pause for approval.",
    tradeoff: "Durable execution adds a database and workflow layer in exchange for recovery across process failures.",
    stack: "TypeScript / DBOS / PostgreSQL",
  },
  {
    title: "Auth Server",
    problem: "An authentication service with explicit domain boundaries.",
    decision: "Identity and Authentication are separate contexts with a one-way dependency enforced by lint rules. Refresh-token rotation detects reuse; architectural decisions are recorded alongside the code.",
    tradeoff: "Persistence ports allow Postgres and MongoDB implementations, at the cost of maintaining an additional abstraction.",
    stack: "NestJS / TypeScript / PostgreSQL / MongoDB",
  },
  {
    title: "Toolwright",
    problem: "A terminal coding agent with control over its execution loop.",
    decision: "A custom loop built on the Vercel AI SDK handles tool calls, approvals, and session persistence. Single- and multi-turn evaluations check behaviour.",
    tradeoff: "Owning the loop gives direct control over agent behaviour and makes its orchestration my responsibility to maintain.",
    stack: "TypeScript / Node.js / Vercel AI SDK",
  },
];

export function Projects() {
  const others = projects.filter((project) => !selected.some((item) => item.title === project.title));

  return (
    <section id="projects" className="border-t py-16 sm:py-20">
      <h2 className="section-title">Selected work</h2>
      <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">Independent projects exploring recovery, domain boundaries, and control over execution.</p>
      <div className="mt-10 divide-y">
        {selected.map((project, index) => {
          const source = projects.find((item) => item.title === project.title)?.github;
          return (
            <article key={project.title} className="grid gap-5 py-9 first:pt-0 sm:grid-cols-[11rem_1fr] sm:gap-8">
              <div>
                <p className="mb-3 font-mono text-xs text-muted-foreground" aria-hidden="true">0{index + 1}</p>
                <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
                {source && <a href={source} className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-primary underline-offset-4 hover:underline">View source <span aria-hidden="true" className="ml-2">↗</span></a>}
              </div>
              <div>
                <p className="font-medium">{project.problem}</p>
                <p className="mt-3 leading-relaxed text-muted-foreground">{project.decision}</p>
                <p className="mt-4 border-l-2 border-primary/40 pl-4 text-sm leading-relaxed text-muted-foreground"><span className="font-medium text-foreground">Trade-off. </span>{project.tradeoff}</p>
                <p className="mt-5 text-xs leading-relaxed text-muted-foreground">{project.stack}</p>
              </div>
            </article>
          );
        })}
      </div>
      <details className="mt-5 border-t pt-6">
        <summary className="w-fit cursor-pointer py-2 text-sm font-medium text-muted-foreground">Other projects</summary>
        <ul className="mt-4 space-y-5">
          {others.map((project) => (
            <li key={project.title} className="text-sm leading-relaxed">
              {project.github ? <a className="font-medium text-primary underline-offset-4 hover:underline" href={project.github}>{project.title} ↗</a> : <span className="font-medium">{project.title}</span>}
              <p className="mt-1 text-muted-foreground">{project.title === "go-fit" ? "Go backend for users and workouts, with domain boundaries, authentication, and database migrations." : project.title === "Soccer Tournaments" ? "Tournament management API built with C# and .NET 10 as a modular monolith, with a Next.js frontend." : "A platform connecting farm employers with seasonal workers."}{!project.github && " Private repository."}</p>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
