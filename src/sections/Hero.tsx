import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="home" className="pt-16 pb-16 sm:pt-24 sm:pb-20">
      <p className="mb-5 text-sm font-medium text-primary">Founding Backend Engineer · Athens, Greece</p>
      <h1 className="max-w-3xl text-4xl leading-[1.12] font-semibold tracking-tight sm:text-5xl lg:text-6xl">Backend engineering.<br />Software architecture.</h1>
      <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">I design and build backend systems, from architecture through to production. My experience spans cybersecurity, SaaS, and government systems, with a focus on clear domain boundaries and maintainable software.</p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Button asChild><a href="#projects">Selected work</a></Button>
        <a className="quiet-link inline-flex min-h-11 items-center px-2 text-sm font-medium" href="#contact">Get in touch <span aria-hidden="true" className="ml-2">↗</span></a>
      </div>
    </section>
  );
}
