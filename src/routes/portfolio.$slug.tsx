import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { getProject, projects, type Project } from "@/data/projects";

export const Route = createFileRoute("/portfolio/$slug")({
  head: ({ params }) => {
    const project = getProject(params.slug);
    const heroSrc =
      project?.slug === "loose"
        ? "/portfolio/loose/hero.svg"
        : project
          ? `/portfolio/${project.slug}/hero.jpg`
          : undefined;
    const title = project ? `${project.title} — Zineb Kamal` : "Case study — Zineb Kamal";
    const description = project?.intro.slice(0, 155) ?? "Case study by Zineb Kamal.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        ...(heroSrc ? [{ property: "og:image", content: heroSrc }] : []),
      ],
    };
  },
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    if (project.htmlPage) {
      throw redirect({ href: project.htmlPage, reloadDocument: true });
    }

    return { project };
  },
  notFoundComponent: () => (
    <div className="min-h-screen bg-background px-6 py-32 text-foreground">
      <SiteNav />
      <div className="mx-auto max-w-screen-md">
        <h1 className="font-display text-6xl uppercase">Case not found</h1>
        <Link
          to="/portfolio"
          className="mt-8 inline-block font-mono text-xs uppercase tracking-widest underline"
        >
          ← Back to portfolio
        </Link>
      </div>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="min-h-screen bg-background px-6 py-32 text-foreground">
      <p className="font-mono text-xs">{error.message}</p>
    </div>
  ),
  component: CasePage,
});

const accentText: Record<string, string> = {
  fuchsia: "text-fuchsia",
  cobalt: "text-cobalt",
  yellow: "text-yellow",
};
const accentBg: Record<string, string> = {
  fuchsia: "bg-fuchsia",
  cobalt: "bg-cobalt",
  yellow: "bg-yellow",
};

function CasePage() {
  const { project } = Route.useLoaderData() as { project: Project };
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];
  const heroSrc =
    project.slug === "loose" ? "/portfolio/loose/hero.svg" : `/portfolio/${project.slug}/hero.jpg`;

  if (project.slug === "loose") {
    return <LooseCasePage next={next} />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />

      {/* HEADER */}
      <header className="px-6 pb-12 pt-40">
        <div className="mx-auto max-w-screen-xl">
          <Link
            to="/portfolio"
            className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-foreground"
          >
            ← Portfolio
          </Link>
          <div
            className={`mt-12 font-mono text-xs uppercase tracking-[0.25em] ${accentText[project.accent]}`}
          >
            ( {project.n} ) — {project.category}
          </div>
          <h1 className="mt-4 font-display text-[14vw] uppercase leading-[0.85] tracking-tighter md:text-[8vw]">
            {project.title}
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            <span>Year · {project.year}</span>
            {project.tags.map((t) => (
              <span key={t}>· {t}</span>
            ))}
          </div>
          <p className="mt-10 max-w-[64ch] text-lg text-foreground/80 md:text-xl">
            {project.subtitle}
          </p>
        </div>
      </header>

      {/* HERO */}
      <section className="px-6">
        <div className="mx-auto max-w-screen-xl">
          <div
            className={`relative aspect-[16/10] w-full overflow-hidden ${accentBg[project.accent]}`}
          >
            <img
              src={heroSrc}
              alt={`${project.title} — hero`}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-screen-xl grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-3">
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              ( About )
            </div>
          </div>
          <p className="col-span-12 max-w-[60ch] text-pretty text-lg text-foreground/80 md:col-span-9 md:text-xl">
            {project.intro}
          </p>
        </div>
      </section>

      {/* SECTIONS */}
      {project.sections.map((section, i) => (
        <section
          key={i}
          className={`px-6 py-20 ${i % 2 === 1 ? "bg-foreground text-background" : ""}`}
        >
          <div className="mx-auto max-w-screen-xl">
            {section.heading && (
              <h2 className="mb-10 font-display text-4xl uppercase tracking-tight md:text-5xl">
                <span className={accentText[project.accent]}>/</span> {section.heading}
              </h2>
            )}
            {section.body && (
              <p
                className={`mb-12 max-w-[60ch] text-base md:text-lg ${i % 2 === 1 ? "text-background/80" : "text-muted-foreground"}`}
              >
                {section.body}
              </p>
            )}
            <div
              className={`grid gap-6 ${
                section.images.length === 1
                  ? "grid-cols-1"
                  : section.images.length === 2
                    ? "grid-cols-1 md:grid-cols-2"
                    : "grid-cols-1 md:grid-cols-3"
              }`}
            >
              {section.images.map((src, j) => (
                <div key={src} className={`overflow-hidden ${j % 2 === 1 ? "md:mt-12" : ""}`}>
                  <img
                    src={src}
                    alt={`${project.title} — ${section.heading ?? "image"} ${j + 1}`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* NEXT CASE */}
      <section className="border-t border-foreground/10 px-6 py-32">
        <div className="mx-auto flex max-w-screen-xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Next case ({next.n})
            </div>
            <h3
              className={`mt-4 font-display text-6xl uppercase leading-[0.9] tracking-tight md:text-7xl ${accentText[next.accent]}`}
            >
              {next.title}
            </h3>
          </div>
          <Link
            to="/portfolio/$slug"
            params={{ slug: next.slug }}
            className="group inline-flex items-center gap-4 border-2 border-foreground px-8 py-5 font-display text-2xl uppercase tracking-tight transition-all hover:bg-foreground hover:text-background"
          >
            View case
            <span className="transition-transform group-hover:translate-x-2">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

function LooseCasePage({ next }: { next: Project }) {
  return (
    <div className="min-h-screen bg-[#f7f3ed] text-[#171714]">
      <SiteNav />

      <header className="relative overflow-hidden px-6 pb-20 pt-36 md:pb-28 md:pt-44">
        <div className="absolute -right-20 top-28 h-64 w-64 rounded-full bg-[#f2d85b]/70 blur-[1px] md:right-[12%] md:h-96 md:w-96" />
        <div className="absolute -bottom-20 left-[12%] h-56 w-56 rounded-full bg-[#d58aa9]/40 md:h-80 md:w-80" />
        <div className="relative mx-auto max-w-screen-xl">
          <Link
            to="/portfolio"
            className="font-mono text-xs uppercase tracking-[0.25em] text-[#56554f] hover:text-[#171714]"
          >
            ← Portfolio
          </Link>
          <div className="mt-16 font-mono text-xs uppercase tracking-[0.25em] text-[#356c79]">
            ( 09 ) — Sportswear · Yoga · Chill
          </div>
          <h1 className="mt-5 font-display text-[23vw] uppercase leading-[0.72] tracking-tighter md:text-[18vw]">
            LOOSE
          </h1>
          <p className="mt-10 max-w-2xl font-display text-2xl uppercase leading-tight md:text-4xl">
            Comfort, motion
            <br />
            <span className="text-[#c35d8e]">and a little more ease.</span>
          </p>
          <div className="mt-12 flex flex-wrap gap-3 font-mono text-[10px] uppercase tracking-[0.2em]">
            {["SS26", "Organic cotton", "Relaxed silhouettes", "Freedom of movement"].map(
              (item) => (
                <span key={item} className="border border-[#171714]/25 px-3 py-2">
                  {item}
                </span>
              ),
            )}
          </div>
        </div>
      </header>

      <section className="px-6 pb-20">
        <div className="mx-auto max-w-screen-xl">
          <img
            src="/portfolio/loose/hero.svg"
            alt="Loose — sportswear, yoga and chill"
            className="aspect-[16/9] w-full object-cover"
          />
        </div>
      </section>

      <section className="bg-[#dce9e5] px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-screen-xl gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-[#356c79]">
              01 / The idea
            </div>
            <h2 className="mt-5 font-display text-5xl uppercase leading-[0.9] tracking-tight md:text-7xl">
              Sport
              <br />
              as a pause.
            </h2>
          </div>
          <div className="space-y-6 md:col-span-7 md:col-start-6">
            <p className="text-xl leading-relaxed md:text-2xl">
              Sportswear is often built around compression and performance—even where the body needs
              to breathe most. LOOSE proposes another way: comfort and release, with the same
              attention to quality.
            </p>
            <p className="max-w-2xl text-base leading-relaxed text-[#454640] md:text-lg">
              A relaxed, colorful wardrobe for a generation that moves to feel good before wanting
              to perform. Yoga, Pilates by the Seine, and everyday movement become an invitation to
              slow down.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-screen-xl">
          <div className="font-mono text-xs uppercase tracking-[0.25em] text-[#356c79]">
            02 / Concept board
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { number: "01", label: "Yoga roots", color: "bg-[#dce9e5]" },
              { number: "02", label: "Y2K sportswear nostalgia", color: "bg-[#f3d9e3]" },
              { number: "03", label: "Holi-inspired color", color: "bg-[#f2d85b]" },
              { number: "04", label: "Relaxed silhouettes", color: "bg-[#c6dce1]" },
              { number: "05", label: "Organic cotton", color: "bg-[#e7e2d5]" },
              { number: "06", label: "Freedom of movement", color: "bg-[#d8c6df]" },
            ].map((item) => (
              <div
                key={item.number}
                className={`${item.color} flex min-h-48 flex-col justify-between p-6 md:min-h-64 md:p-8`}
              >
                <span className="font-mono text-xs tracking-widest">{item.number} / LOOSE</span>
                <h3 className="max-w-[12ch] font-display text-3xl uppercase leading-[0.95] md:text-4xl">
                  {item.label}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#171714] px-6 py-20 text-[#f7f3ed] md:py-28">
        <div className="mx-auto grid max-w-screen-xl gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-[#f2d85b]">
              03 / Positioning
            </div>
            <h2 className="mt-5 font-display text-5xl uppercase leading-[0.9] tracking-tight md:text-7xl">
              The
              <br />
              easy side
              <br />
              of active.
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <p className="text-lg leading-relaxed text-white/75 md:text-xl">
              For women aged 19–35 who choose brands as much for their values as for their style. In
              a premium legging market centered on compression and performance, LOOSE opens a second
              axis: comfort, softness and relaxation.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-px bg-white/20">
              <div className="bg-[#171714] p-5 md:p-7">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                  Less focus on
                </span>
                <p className="mt-3 font-display text-2xl uppercase md:text-3xl">Compression</p>
                <p className="mt-1 font-display text-2xl uppercase text-white/50 md:text-3xl">
                  Performance
                </p>
              </div>
              <div className="bg-[#171714] p-5 md:p-7">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#f2d85b]">
                  More room for
                </span>
                <p className="mt-3 font-display text-2xl uppercase md:text-3xl">Breathing</p>
                <p className="mt-1 font-display text-2xl uppercase text-[#f2d85b] md:text-3xl">
                  Comfort
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-screen-xl gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-[#356c79]">
              04 / Collection
            </div>
            <h2 className="mt-5 font-display text-5xl uppercase leading-[0.9] tracking-tight md:text-7xl">
              Made to
              <br />
              move softly.
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <p className="max-w-2xl text-lg leading-relaxed text-[#454640] md:text-xl">
              The SS26 range focuses on everyday essentials in cotton jersey, with soft structure
              and relaxed fits. Tops, shorts and pants are designed for studio practice and the
              moments around it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Tops", "Shorts", "Pants"].map((item) => (
                <span
                  key={item}
                  className="border border-[#171714]/25 px-5 py-3 font-display text-2xl uppercase"
                >
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-12 border-t border-[#171714]/20 pt-5">
              <div className="font-mono text-xs uppercase tracking-[0.25em] text-[#356c79]">
                Product detail / T04
              </div>
              <p className="mt-3 font-display text-3xl uppercase">Soleil Tank</p>
              <div className="mt-5 grid grid-cols-2 gap-y-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#56554f] sm:grid-cols-4">
                <span>Season · SS26</span>
                <span>Fabric · Cotton jersey</span>
                <span>Size · S</span>
                <span>Detail · Cotton binding</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#dce9e5] px-6 py-20 md:py-28">
        <div className="mx-auto max-w-screen-xl">
          <div className="font-mono text-xs uppercase tracking-[0.25em] text-[#356c79]">
            05 / Sales strategy
          </div>
          <div className="mt-8 grid gap-px bg-[#171714]/20 md:grid-cols-3">
            {[
              {
                phase: "Phase 01",
                title: "Launch",
                detail:
                  "Direct-to-customer sales after a first event or drop, with pre-orders online and through social media.",
              },
              {
                phase: "Phase 02",
                title: "Studio distribution",
                detail:
                  "Selective yoga and Pilates studio stockists, teacher gifting, and partner codes for students. Availability stays intentionally limited.",
              },
              {
                phase: "Phase 03",
                title: "Targeted expansion",
                detail:
                  "Yoga-focused cities — London, New York and Copenhagen — with temporary pop-ups connected to local retreats.",
              },
            ].map((phase) => (
              <article key={phase.phase} className="bg-[#dce9e5] p-6 md:p-8">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
                  {phase.phase}
                </span>
                <h3 className="mt-8 font-display text-3xl uppercase">{phase.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-[#454640] md:text-base">
                  {phase.detail}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-[#454640] md:text-base">
            Organic cotton and the brand experience support the premium price. The strategy
            prioritizes community, repeat purchase and considered distribution over raw launch
            volume.
          </p>
        </div>
      </section>

      <section className="bg-[#f2d85b] px-6 py-20 md:py-28">
        <div className="mx-auto max-w-screen-xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.25em]">
                06 / The presentation
              </div>
              <h2 className="mt-5 font-display text-5xl uppercase leading-[0.9] tracking-tight md:text-7xl">
                From concept
                <br />
                to image.
              </h2>
            </div>
            <a
              href="/portfolio/loose/loose.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 border-2 border-[#171714] px-6 py-4 font-mono text-xs uppercase tracking-[0.15em] transition-colors hover:bg-[#171714] hover:text-[#f2d85b]"
            >
              Open full PDF ↗
            </a>
          </div>
          <div className="mt-10 overflow-hidden border border-[#171714]/20 bg-white">
            <iframe
              src="/portfolio/loose/loose.pdf#view=FitH"
              title="Loose project presentation PDF"
              className="h-[75vh] min-h-[560px] w-full"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-[#171714]/15 px-6 py-24">
        <div className="mx-auto flex max-w-screen-xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-[#56554f]">
              Next case ({next.n})
            </div>
            <h2
              className={`mt-4 font-display text-5xl uppercase leading-[0.9] tracking-tight md:text-7xl ${accentText[next.accent]}`}
            >
              {next.title}
            </h2>
          </div>
          <Link
            to="/portfolio/$slug"
            params={{ slug: next.slug }}
            className="group inline-flex items-center gap-4 border-2 border-[#171714] px-8 py-5 font-display text-2xl uppercase tracking-tight transition-colors hover:bg-[#171714] hover:text-[#f7f3ed]"
          >
            View next case
            <span className="transition-transform group-hover:translate-x-2">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
