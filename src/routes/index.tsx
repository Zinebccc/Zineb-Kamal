import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { withBasePath } from "@/lib/paths";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Zineb Kamal — Fashion & Leathergoods Designer" },
      {
        name: "description",
        content:
          "Resume of Zineb Kamal — fashion and leathergoods designer specializing in product development and product management.",
      },
      { property: "og:title", content: "Zineb Kamal — Fashion & Leathergoods Designer" },
      {
        property: "og:description",
        content:
          "Resume of Zineb Kamal — fashion and leathergoods designer specializing in product development and product management.",
      },
    ],
  }),
  component: ResumePage,
});

const experience = [
  {
    period: "00 / Feb 2026 — Present",
    role: "Leather goods Designer Intern",
    org: "baubeau Paris",
    blurb:
      "• Co-led the creative repositioning of Baubeau Paris, contributed to the definition of a new visual identity and the design and application of a new brand monogram across the product line.\n• Owned end-to-end development of the FW26 collection (6 references in calf leather with zamac and laiton hardware) from concept sketches and technical drawings through prototyping, coordination with 4 suppliers, and production follow-up.\n• Designed and delivered a co-branded handbag in collaboration with a brand influencer, managing the full creative-to-product pipeline from initial brief to final realization.\n• Managed direct B2B communication with 4 French- and English-speaking suppliers, overseeing quality control on prototypes and finished goods at reception and pre-shipment stages.\n• Consolidated and structured technical pack archives for previous collections, ensuring accurate product documentation for internal and supplier use.",
    accent: "fuchsia" as const,
  },
  {
    period: "01 / Jul 2025 — Present",
    role: "Project Coordinator — Jewelry Section",
    org: "Collectif Label Oued",
    blurb:
      "Designing an upcycled jewelry collection for Label Oued, in collaboration with the Sustainable Fashion Week in Madrid. Coordinating production with the jewelry students of CMC Casablanca.",
    accent: "cobalt" as const,
  },
  {
    period: "02 / Oct 2025",
    role: "Leather Goods Internship",
    org: "Maison Hamon",
    blurb:
      "Worked alongside prototypists: cutting, assembly and finishing in leather goods.\nContributed to prototype development and the refinement of design details.",
    accent: "fuchsia" as const,
  },
  {
    period: "03 / May 2025 — Sep 2025",
    role: "Brand Manager",
    org: "Osoul",
    blurb:
      "Managing collection production with artisans and industry partners. Overseeing the brand, VIP client relationships and international events.",
    accent: "yellow" as const,
  },
  {
    period: "04 / Jul 2024 — Apr 2025",
    role: "Innovation & Digitalization Project Manager",
    org: "CTTH",
    blurb:
      "Supported 3 major Moroccan brands through their launch and first collection.\nCreated and developed 5 collections, handled order placement and production follow-up.\nOrganized 2 seminars (70 participants in the first, 60% textile decision-makers) and curated part of the Maroc In Mode (MIM) trade show — including the first trend space and a pavilion dedicated to Moroccan brands.\nLed digital transformation (Style3D, LiveTrend, Midjourney, Vizoo…), cutting design and prototyping time by 30%.\nDrove client prospecting and outreach: +50% visibility in 7 months and 3 new key accounts.",
    accent: "cobalt" as const,
  },
  {
    period: "05 / Jul 2023 — Oct 2024",
    role: "Footwear Designer",
    org: "Zyne Chaussures",
    blurb:
      "Designed the Winter 2024 footwear collection. Sourced suppliers, developed handcrafted details (embroidery, weaving, beading, crochet…), and coordinated between the brand and artisans.",
    accent: "yellow" as const,
  },
  {
    period: "06 / Feb 2024 — May 2024",
    role: "Artistic Direction Assistant",
    org: "Dihyan Jewelry",
    blurb:
      "Designed 2 fashion jewelry collections rooted in Moroccan inspiration. Managed social media, built the visual identity and brand guidelines, organized pop-ups, private sales, and shootings, coordinating brand, clients and suppliers.",
    accent: "yellow" as const,
  },
  {
    period: "07 / Nov 2023 — Jan 2024",
    role: "Lingerie Designer",
    org: "Sigmatex",
    blurb:
      "Designed men's and women's underwear lines and followed development through to production.",
    accent: "cobalt" as const,
  },
  {
    period: "08 / 2023 — Present",
    role: "Freelance Jewelry Designer & Illustrator",
    org: "Independent",
    blurb:
      "Designing fine and fashion jewelry tailored to each brand's DNA. Creating illustrations for brand events and campaigns.",
    accent: "fuchsia" as const,
  },
  {
    period: "09 / Feb 2023 — Apr 2023",
    role: "Final Internship — Designer",
    org: "Simtis / Diamantine",
    blurb:
      "Designed a full collection for Diamantine and supervised production follow-up.",
    accent: "fuchsia" as const,
  },
];

const skills = [
  "Pack Office",
  "Adobe Illustrator",
  "Adobe Photoshop",
  "Style3D",
  "Clo3D",
  "Xtex Vizoo",
  "Artlist",
  "Procreate",
];

const softSkills = [
  "Autonomy, proactivity and initiative.",
  "Time management, prioritization and meeting deadlines.",
  "Effective communication and understanding of needs.",
  "Creativity, adaptability and problem-solving.",
  "Reliability and attention to detail.",
  "Ability to manage multiple projects simultaneously.",
];

const accentMap = {
  cobalt: "bg-cobalt",
  yellow: "bg-yellow",
  fuchsia: "bg-fuchsia",
};

const accentTextMap = {
  cobalt: "group-hover:text-cobalt",
  yellow: "group-hover:text-yellow",
  fuchsia: "group-hover:text-fuchsia",
};

function ResumePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />

      {/* HERO */}
      <header className="relative flex min-h-screen flex-col justify-end overflow-hidden px-6 pb-16 pt-32">
        <div className="relative z-10">
          <div className="animate-slide-up font-mono text-sm text-foreground/60 [animation-delay:100ms]">
            ( 01 ) — FASHION & LEATHERGOODS DESIGNER — PRODUCT DEVELOPMENT & PRODUCT MANAGEMENT
          </div>
          <h1 className="animate-slide-up mt-4 font-display text-[18vw] uppercase leading-[0.82] tracking-tighter [animation-delay:200ms]">
            ZINEB
            <span className="mt-6 block text-fuchsia">KAMAL</span>
          </h1>
          <p className="animate-slide-up mt-8 max-w-[48ch] text-pretty [animation-delay:300ms] text-base font-sans font-normal">
            Multidisciplinary Fashion Designer & Product Development Consultant.
          </p>
        </div>

        <div className="absolute bottom-8 right-6 z-10 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.25em]">
          <span className="h-px w-10 bg-foreground" />
          Scroll
        </div>
      </header>

      {/* EXPERIENCE */}
      <section className="px-6 py-32">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-4">
            <h2 className="sticky top-32 font-mono text-xs uppercase tracking-[0.25em]">
              <span className="text-cobalt">/</span> Experience
            </h2>
          </div>
          <div className="col-span-12 flex flex-col gap-20 md:col-span-8">
            {experience.map((job) => (
              <article key={job.period} className="group">
                <span className="mb-3 block font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {job.period}
                </span>
                <h3
                  className={`font-display text-4xl uppercase leading-tight tracking-tight transition-colors md:text-5xl ${accentTextMap[job.accent]}`}
                >
                  {job.role} <span className="text-muted-foreground">— {job.org}</span>
                </h3>
                <p className="mt-4 max-w-xl whitespace-pre-line text-muted-foreground">{job.blurb}</p>
                <div className="mt-6 h-px w-full overflow-hidden bg-foreground/10">
                  <div
                    className={`h-full w-full origin-left -translate-x-full transition-transform duration-700 ${accentMap[job.accent]} group-hover:translate-x-0`}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS + EDUCATION */}
      <section className="bg-foreground px-6 py-32 text-background">
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-12 gap-12">
            <div className="col-span-12 md:col-span-6">
              <div className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-background/50">
                <span className="text-yellow">/</span> Expertise
              </div>
              <ul className="space-y-3 font-display text-5xl uppercase leading-none md:text-6xl">
                {skills.map((s, i) => {
                  const hover = ["hover:text-fuchsia", "hover:text-cobalt", "hover:text-yellow"][i % 3];
                  return (
                    <li
                      key={s}
                      className={`cursor-default transition-colors ${hover}`}
                    >
                      {s}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-12">
                <div className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-background/50">
                  <span className="text-cobalt">/</span> Soft skills
                </div>
                <ul className="list-disc space-y-2 pl-5 text-background/80">
                  {softSkills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="col-span-12 md:col-span-6">
              <div className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-background/50">
                <span className="text-cobalt">/</span> Education
              </div>
              <div className="space-y-8">
                <div className="border-l-2 border-fuchsia pl-6">
                  <p className="font-display text-2xl uppercase">Exchange Semester</p>
                  <p className="font-mono text-xs text-background/60">École Duperré Paris · Present</p>
                </div>
                <div className="border-l-2 border-fuchsia pl-6">
                  <p className="font-display text-2xl uppercase">Professional Bachelor — Styling & Design</p>
                  <p className="font-mono text-xs text-background/60">Academy de Mode de Casablanca · 2020 - 2023</p>
                </div>
              </div>

              <div className="mt-16 border-t border-background/10 pt-8">
                <div className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-background/50">
                  <span className="text-yellow">/</span> Languages
                </div>
                <div className="flex flex-wrap gap-2">
                  {["Arabic — Fluent", "French — Fluent", "English — Fluent", "Spanish — Basics / Learning", "Italian — Basics / Learning"].map((l) => (
                    <span
                      key={l}
                      className="border border-background/20 px-3 py-1 font-mono text-xs uppercase tracking-widest"
                    >
                      {l}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO CTA */}
      <section className="bg-yellow px-6 py-32 text-foreground">
        <div className="mx-auto flex max-w-screen-xl flex-col items-start justify-between gap-12 md:flex-row md:items-end">
          <div>
            <div className="mb-6 font-mono text-xs uppercase tracking-[0.25em]">
              <span className="text-cobalt">/</span> Want to see the work?
            </div>
            <h2 className="font-display text-[12vw] uppercase leading-[0.85] tracking-tighter md:text-[8vw]">
              SELECTED<br />
              <span className="text-fuchsia">PROJECTS →</span>
            </h2>
          </div>
          <Link
            to="/portfolio"
            className="group inline-flex items-center gap-4 border-2 border-foreground bg-foreground px-10 py-6 font-display text-3xl uppercase tracking-tight text-background transition-all hover:bg-fuchsia hover:text-foreground"
          >
            View Portfolio
            <span className="transition-transform group-hover:translate-x-2">→</span>
          </Link>
        </div>
      </section>

      {/* CONTACT FOOTER */}
      <footer id="contact" className="bg-background px-6 py-24">
        <div className="mx-auto max-w-screen-xl">
          <div className="mb-12 font-mono text-xs uppercase tracking-[0.25em]">
            <span className="text-cobalt">/</span> Get in touch
          </div>
          <h3 className="font-display text-[10vw] uppercase leading-none tracking-tighter md:text-[6vw]">
            LET'S <span className="text-yellow">TALK.</span>
          </h3>
          <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { label: "Email", value: "kamalzineb@yahoo.com", href: "mailto:kamalzineb@yahoo.com", hover: "group-hover:text-cobalt" },
              { label: "Phone", value: "+33 7 58 89 24 97", href: "tel:+33758892497", hover: "group-hover:text-yellow" },
              { label: "Based in", value: "Paris", href: "#", hover: "group-hover:text-cobalt" },
              { label: "Portfolio", value: "View work →", href: "/portfolio", hover: "group-hover:text-yellow" },
            ].map((c) => (
              <a
                key={c.label}
                href={withBasePath(c.href)}
                className="group block border-t border-foreground/20 pt-4"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                  {c.label}
                </div>
                <div className={`mt-2 font-display text-xl uppercase transition-colors ${c.hover}`}>
                  {c.value}
                </div>
              </a>
            ))}
          </div>
          <div className="mt-24 flex justify-between border-t border-foreground/10 pt-6 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            <span>© 2026 Zineb Kamal</span>
            <span>Designed & built with intent</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
