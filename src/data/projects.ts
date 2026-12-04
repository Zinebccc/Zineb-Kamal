export type Accent = "fuchsia" | "cobalt" | "yellow";

export type Project = {
  slug: string;
  htmlPage?: string;
  n: string;
  title: string;
  subtitle: string;
  category: string;
  tags: string[];
  year: string;
  accent: Accent;
  intro: string;
  sections: { heading?: string; body?: string; images: string[] }[];
};

const projectEntries: Project[] = [
  {
    slug: "the-right-times",
    htmlPage: "/portfolio/right-times/index.html",
    n: "01",
    title: "The Right Times Collection",
    subtitle: "Graduation collection — upcycling & hand embroidery",
    category: "Couture · Collection",
    tags: ["Couture", "Upcycling", "Embroidery"],
    year: "2022/2023",
    accent: "fuchsia",
    intro:
      "The Right Times is a graduation collection paying tribute to the elegance of the 1950s by revisiting the codes of Dior's Bar suit through structured bodices and generous skirts. Inspired by childhood memories of a sewing atelier, it reflects a fascination with forgotten materials and textile fragments carrying their own histories. Fabric offcuts, threads, beads and buttons salvaged from different workshops become the raw materials for new creations and are given a second life. Each piece is hand-embroidered, combining organic motifs, reused materials and meticulous craft. Inspired by Liz Payne's colorful approach and William Lachance's compositional work, the collection explores a dialogue between structure and spontaneity. At the intersection of couture, upcycling and textile memory, every material becomes part of a new narrative.",
    sections: [
      {
        heading: "Inspirations & references",
        body:
          "Research into color, material and ornamentation brings together couture references and spontaneous textile compositions, including the work of Liz Payne and William Lachance.",
        images: [
          "/portfolio/right-times/02.jpg",
          "/portfolio/right-times/03.jpg",
          "/portfolio/right-times/04.jpg",
        ],
      },
      {
        heading: "Textile research & experimentation",
        body:
          "Fabric offcuts, threads, beads and buttons salvaged from different workshops are reworked through hand embroidery and material experimentation.",
        images: ["/portfolio/right-times/05.jpg", "/portfolio/right-times/06.jpg"],
      },
      {
        heading: "Final looks",
        body: "",
        images: ["/portfolio/right-times/07.jpg"],
      },
    ],
  },
  {
    slug: "chambre-1960",
    htmlPage: "/portfolio/chambre-1960/index.html",
    n: "07",
    title: "DA&Styling",
    subtitle: "Art direction & set design",
    category: "Art Direction · Editorial",
    tags: ["Direction", "Editorial", "Set Design"],
    year: "2024",
    accent: "cobalt",
    intro:
      "Chambre 1960 is an art direction project inspired by the 1960s and the visual universe of The Grand Budapest Hotel. The aim was to build a narrative atmosphere from objects sourced in flea markets, where each element dialogues with the garment to compose an expressive image — between nostalgia and contemporary energy.",
    sections: [
      {
        heading: "Composition & details",
        body:
          "The chromatic palette is built from the selected objects, blending pastel tones and vivid colors. The set design relies on accumulation, composition, and the play of contrasts.",
        images: ["/portfolio/chambre-1960/02.jpg"],
      },
    ],
  },
  {
    slug: "tissage-denim",
    htmlPage: "/portfolio/tissage-denim/index.html",
    n: "08",
    title: "Shoes-Zyne",
    subtitle: "Textile research & artisanal craft",
    category: "Textile · Research",
    tags: ["Textile", "Craft", "Upcycling"],
    year: "2024",
    accent: "yellow",
    intro:
      "This project explores the revaluation of denim offcuts from the Moroccan textile industry through artisanal weaving. By combining denim threads with Moroccan passementerie — traditionally used in artisanal garments — I developed a hybrid material designed for high-end applications.",
    sections: [
      {
        heading: "Textile development",
        body:
          "The weaving work relies on the contrast between an industrial material and artisanal techniques. This experimentation aims to create a rich, vibrant and textured surface, suited to contemporary uses.",
        images: ["/portfolio/tissage-denim/02.jpg"],
      },
      {
        heading: "Application",
        body:
          "The material was conceived for application in high-end footwear, but can also adapt to accessories or collection pieces, depending on the creative context.",
        images: ["/portfolio/tissage-denim/03.jpg", "/portfolio/tissage-denim/04.jpg"],
      },
    ],
  },
  {
    slug: "loose",
    htmlPage: "/portfolio/loose/womenswear-sport.html",
    n: "05",
    title: "Womenswear-Sport",
    subtitle: "Sportswear • yoga • chill",
    category: "Sportswear · Concept",
    tags: ["Sportswear", "Yoga", "Comfort"],
    year: "2026",
    accent: "yellow",
    intro:
      "LOOSE is a sportswear concept built around softness, freedom of movement and everyday ease. The project draws from the roots of yoga, Y2K sportswear nostalgia and holi-inspired color, translating them into a modern wardrobe shaped by comfort, breathability and relaxed silhouettes.",
    sections: [
      {
        heading: "Problematic & positioning",
        body:
          "The project tackles a clear gap in premium sportswear: the market is saturated by compression, performance and technical demands, while comfort, softness and emotional ease remain underexplored. LOOSE positions itself around a second axis — relaxed movement, natural comfort and a more human approach to performance — for women aged 19 to 35 looking for pieces that feel good before they look perfect.",
        images: [],
      },
      {
        heading: "Concept board",
        body:
          "Inspired by the roots of yoga, Y2K sportswear nostalgia and vibrant holi tones, the brand explores soft silhouettes, organic cotton and a calm palette that feels grounded and uplifting. The concept is about movement without tension: freedom of motion, natural comfort and a flexible wardrobe that speaks to modern everyday rituals.",
        images: [],
      },
      {
        heading: "Brand moodboard",
        body:
          "Indian yoga, calm, vintage 00s sportswear, wellness retreats and a fluid relationship between body and breath inform the visual language. The moodboard balances softness, ritual and ease, bringing together a premium, contemporary identity rooted in mindful movement.",
        images: [],
      },
      {
        heading: "Product direction",
        body:
          "The collection develops a streamlined range of tops, shorts and pants for SS26, with attention to fabric behavior, silhouette and feeling. The reference materials point toward cotton jersey, soft structure and a relaxed fit designed for studio practice, daily movement and a slow, elevated lifestyle.",
        images: [],
      },
    ],
  },
  {
    slug: "label-oued-scarves",
    htmlPage: "/portfolio/label-oued-scarves/index.html",
    n: "06",
    title: "Illustration-Scarf",
    subtitle: "Illustration & textile design",
    category: "Illustration · Accessories",
    tags: ["Illustration", "Label Oued", "Textile"],
    year: "2026",
    accent: "cobalt",
    intro:
      "For the launch of the Franco-Moroccan collective LABEL OUED, I created two illustrated scarves telling a graphic story of Casablanca and Moroccan culture. Popular symbols, places and cultural references meet visual signs of exchange between France and Morocco.",
    sections: [],
  },
  {
    slug: "baubeau-leather-goods",
    htmlPage: "/portfolio/baubeau-leather-goods/index.html",
    n: "02",
    title: "Leather Goods & DA-Baubeau Paris",
    subtitle: "Leather goods design & product development",
    category: "Leather Goods · Product Development",
    tags: ["Leather Goods", "Branding", "Product Development"],
    year: "2026",
    accent: "fuchsia",
    intro:
      "At Baubeau Paris, I refined the house monogram for clarity and usability, then developed its application across the product range. The project follows a camera bag from concept sketch through clasp design, technical pack, supplier prototype and final product.",
    sections: [],
  },
  {
    slug: "diesel-menswear",
    htmlPage: "/portfolio/diesel-menswear/index.html",
    n: "04",
    title: "Menswear",
    subtitle: "Collection study — research & product development",
    category: "Menswear · Academic",
    tags: ["Diesel", "Menswear", "Collection"],
    year: "2023",
    accent: "yellow",
    intro:
      "An academic Diesel menswear collection study developed through research, collection planning and product design. The range explores a dance-inspired theme across denim jackets, multi-pocket vests, hoodies, sweatshirts, T-shirts and shirts.",
    sections: [],
  },
  {
    slug: "baubeau-styling",
    htmlPage: "/portfolio/baubeau-styling/index.html",
    n: "03",
    title: "Styling-Baubeau-Paris",
    subtitle: "Art direction & styling",
    category: "Fashion Styling · Editorial",
    tags: ["Styling", "Art Direction", "Baubeau Paris"],
    year: "—",
    accent: "cobalt",
    intro:
      "I co-directed the art direction and styling for a Baubeau Paris photo shoot. The looks keep attention on the bags, with considered accessories adding contrast. Detailed shopping lists and a run-of-show supported a smooth shoot.",
    sections: [],
  },
];

export const projects = projectEntries.sort((a, b) => a.n.localeCompare(b.n));

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
