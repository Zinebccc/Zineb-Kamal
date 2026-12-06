import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { projects } from "@/data/projects";
import { withBasePath } from "@/lib/paths";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Zineb Kamal" },
      { name: "description", content: "Selected projects in fashion, jewelry, leather goods and textile by Zineb Kamal." },
      { property: "og:title", content: "Portfolio — Zineb Kamal" },
      { property: "og:description", content: "Selected projects in fashion, jewelry, leather goods and textile by Zineb Kamal." },
    ],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />

      {/* HEADER */}
      <header className="relative px-6 pb-16 pt-40">
        <div className="font-mono text-xs uppercase tracking-[0.25em] text-cobalt">
          ( 02 ) — Selected Works
        </div>
        <h1 className="mt-4 font-display text-[16vw] uppercase leading-[0.85] tracking-tighter">
          PORT<span className="text-fuchsia">FOLIO</span>
        </h1>
        <p className="mt-6 max-w-[48ch] text-lg text-muted-foreground">
          A collection of projects shaped by concept, craft, and visual storytelling.  
        </p>
      </header>

      {/* ABOUT / PRESENTATION */}
      <section className="border-y border-foreground/10 px-6 py-32">
        <div className="mx-auto max-w-screen-xl">
          <div className="font-mono text-xs uppercase tracking-[0.25em] text-cobalt">
            ( About ) — Who I Am
          </div>
          <h2 className="mt-4 font-display text-6xl uppercase leading-[0.9] tracking-tight md:text-7xl">
            Hello, I'm <span className="text-fuchsia">Zineb</span>.
          </h2>
          <div className="mt-8 space-y-5 text-base text-muted-foreground md:text-lg">
            <p>
              A multidisciplinary designer and stylist based in Paris, I support brands from the first idea through to production. I work at the intersection of design, styling and project management: translating an intent into a coherent art direction, then into tangible pieces, with constant attention to materials, construction details and the artisans who make them. This versatility lets me move from sketch to tech pack, from sourcing to visual storytelling, while keeping a clear overall vision.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-widest">
            {["Stylist", "Fashion Designer", "Leather Goods", "Brand Strategist", "Illustrator"].map((t) => (
              <span key={t} className="border border-foreground/30 px-3 py-1">
                · {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT LIST */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-screen-xl">
          <div className="font-mono text-xs uppercase tracking-[0.25em] text-cobalt">
            ( 03 ) — Projects
          </div>
          <div className="mt-8 divide-y divide-foreground/10 border-y border-foreground/10">
            {projects.map((p) => (
              <a
                key={p.slug}
                href={withBasePath(p.htmlPage ?? `/portfolio/${p.slug}`)}
                className="group flex flex-col gap-3 py-6 transition-colors hover:bg-foreground/5 md:flex-row md:items-center md:justify-between"
              >
                <div className="flex items-center gap-4 md:gap-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-cobalt">
                    Project {p.n}
                  </span>
                  <span className="font-display text-3xl uppercase tracking-tight md:text-5xl">
                    {p.title}
                  </span>
                </div>
                <div className="flex flex-col items-start gap-1 text-left md:items-end">
                  <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground/80">
                    {p.category}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* BACK TO RESUME */}
      <section className="bg-foreground px-6 py-32 text-background">
        <div className="mx-auto flex max-w-screen-xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <h2 className="font-display text-[10vw] uppercase leading-[0.85] tracking-tighter md:text-[6vw]">
            WANT THE<br />
            <span className="text-yellow">FULL CV?</span>
          </h2>
          <Link
            to="/"
            className="group inline-flex items-center gap-4 border-2 border-background px-10 py-6 font-display text-2xl uppercase tracking-tight text-background transition-all hover:border-fuchsia hover:bg-fuchsia"
          >
            <span className="transition-transform group-hover:-translate-x-2">←</span>
            Back to Resume
          </Link>
        </div>
      </section>
    </div>
  );
}
