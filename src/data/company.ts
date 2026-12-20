// Everything the site says about the company lives here, so the copy is easy to update.

export const COMPANY = {
  name: "Wellbecure Pharmaceuticals Pvt. Ltd",
  short: "Wellbecure",
  tagline: "We feel, we heal",
  founded: 2022,
  url: "https://wellbecure.vercel.app",
  email: "wellbecure.wbc@gmail.com",
  phone: "+91 88409 85052",
  phoneHref: "tel:+918840985052",
  /** Add the page URL to show a Facebook link in the footer. */
  facebook: "",
  addressLines: [
    "Jai Mumbadevi Chal, Janu Pada,",
    "Vaibhav Nagar, Kandivali East,",
    "Mumbai, Maharashtra 400101",
  ],
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Jai Mumbadevi Chal, Janu Pada, Vaibhav Nagar, Kandivali East, Mumbai 400101"),
  googleVerification: "gnfXxuuwKavsHnBE0sUzjKQNUpvlHaTBBgPPtXlsxgs",
} as const;

export const INTRO =
  "Wellbecure Pharmaceuticals is driven by a passion for quality and a commitment to patient well-being. We market innovative healthcare solutions that address the evolving needs of modern healthcare.";

export const INTRO_MORE =
  "By prioritising patient experience and scientific rigour, we strive to deliver products that make a meaningful difference in people's lives. Our dedication to excellence keeps us at the forefront of healthcare innovation.";

export const ABOUT = [
  `Established in Kandivali, Mumbai in ${COMPANY.founded}, Wellbecure Pharmaceuticals has expanded its operations and now has a Pan India presence.`,
  "We aim to transform lives by bringing innovative ideas, products and services that advance medical care. We collaborate with healthcare professionals to provide access to innovative therapies and healthcare programmes.",
  "Our leadership consists of talented, resourceful professionals with a deep understanding of the pharmaceutical business.",
  "We practise the highest standards of business conduct and stay committed to our core values. We are responsible to our employees, our stakeholders and the communities where we live and work.",
];

export const MOTTO = "Being the best at whatever we do is our motto.";

export const JOURNEY = [
  {
    step: String(COMPANY.founded),
    title: "Founded in Kandivali, Mumbai",
    text: "Wellbecure Pharmaceuticals begins with one promise, “we feel, we heal”, and a focus on quality medicines and patient well-being.",
  },
  {
    step: "Growth",
    title: "Building a focused range",
    text: "Gastro care, clinical nutrition and vitamin products, shaped by what doctors and patients need every day.",
  },
  {
    step: "Reach",
    title: "Pan India presence",
    text: "Operations expand across the country, working hand in hand with healthcare professionals to reach more patients.",
  },
  {
    step: "Today",
    title: "Leading with new launches",
    text: "A dedicated Gastroenterology division, a growing portfolio and new launches that keep us at the forefront of care.",
  },
];

export const PILLARS = [
  { icon: "shield", title: "Quality first", text: "Every product we market is held to strict quality standards, because patients deserve medicines they can trust." },
  { icon: "heart", title: "Patient-centric", text: "We put patient experience at the heart of every decision, from formulation to the final pack." },
  { icon: "stethoscope", title: "Doctor partnerships", text: "We collaborate closely with healthcare professionals to bring innovative therapies within reach." },
  { icon: "flask", title: "Science-led", text: "Scientific rigour guides how we choose, develop and improve the solutions we bring to market." },
  { icon: "globe", title: "Pan India reach", text: "From our base in Mumbai, our presence now spans the length and breadth of India." },
  { icon: "award", title: "Ethical business", text: "We follow the highest standards of business conduct and stay true to our core values." },
] as const;

export const VISION =
  "To be a global leader in providing innovative healthcare solutions that enhance human life.";

export const MISSION =
  "To develop, market and distribute high-quality pharmaceutical products that address unmet medical needs and improve patient outcomes.";

export type Division = {
  name: string;
  text: string;
  points: string[];
  href: string;
};

/** Add a new division here and the home page shows another card. */
export const DIVISIONS: Division[] = [
  {
    name: "Gastroenterology",
    text: "Wellbecure Pharmaceuticals is committed to advancing gastroenterology care, providing innovative solutions for digestive health, liver disorders and gastrointestinal diseases.",
    points: ["Digestive health", "Acid & ulcer care", "Spasm & pain relief", "Gut-friendly nutrition"],
    href: "/products",
  },
];

export const CATEGORIES = ["Gastro care", "Nutrition", "Vitamins & wellness"] as const;
export type Category = (typeof CATEGORIES)[number];

export type Product = {
  slug: string;
  name: string;
  salt: string;
  description: string;
  /** Online shop link; null when the product is not sold online. */
  buyUrl: string | null;
  image: string;
  /** Pixel size of the image, used for the 3D pack's proportions. */
  size: [number, number];
  pack: "box" | "jar";
  category: Category;
  /** Glow colour behind the pack shot. */
  accent: string;
  /** Shown under "Best products" on the home page. */
  featured?: boolean;
  /** Shown on the New Launches page. */
  isNew?: boolean;
};

export const PRODUCTS: Product[] = [
  {
    slug: "tocofre-400",
    name: "Tocofre-400",
    salt: "Vitamin E, Vitamin C & Wheat Germ Oil Softgel Capsules",
    description: "A powerful antioxidant supplement that helps nourish the skin and boost immunity.",
    buyUrl: "https://www.1mg.com/otc/tocofre-400-capsule-otc947378",
    image: "/img/products/tocofre400_f.jpg",
    size: [943, 1006],
    pack: "box",
    category: "Vitamins & wellness",
    accent: "#22c55e",
    featured: true,
  },
  {
    slug: "dotex-80",
    name: "Dotex-80",
    salt: "Drotaverine Hydrochloride 80 mg Tablets IP",
    description: "Relieves smooth muscle spasms in conditions such as renal colic and irritable bowel syndrome.",
    buyUrl: null,
    image: "/img/products/dotex_frunt2.jpeg",
    size: [1600, 756],
    pack: "box",
    category: "Gastro care",
    accent: "#ef4444",
  },
  {
    slug: "dotex-mf",
    name: "Dotex-MF",
    salt: "Drotaverine Hydrochloride 80 mg + Mefenamic Acid 250 mg Tablets",
    description: "A combination medicine that relieves pain and spasms of menstrual cramps and gastrointestinal conditions.",
    buyUrl: null,
    image: "/img/products/dotexmf.jpg",
    size: [2111, 2387],
    pack: "box",
    category: "Gastro care",
    accent: "#f97316",
  },
  {
    slug: "reywell",
    name: "Reywell",
    salt: "Rabeprazole Sodium Powder for Oral Suspension (Sachets)",
    description: "A proton pump inhibitor that reduces stomach acid, used to treat GERD and ulcers.",
    buyUrl: null,
    image: "/img/products/reywell.jpg",
    size: [417, 318],
    pack: "box",
    category: "Gastro care",
    accent: "#ec4899",
  },
  {
    slug: "dopivit",
    name: "Dopivit",
    salt: "Peptide Powder – Nutritional Supplement for GI Tolerance",
    description: "A specialised nutritional supplement that supports gastrointestinal health and digestion.",
    buyUrl: "https://www.1mg.com/otc/dopivit-peptide-powder-vanilla-sugar-free-otc1077319",
    image: "/img/products/dopivit.jpg",
    size: [363, 487],
    pack: "jar",
    category: "Nutrition",
    accent: "#0ea5e9",
    featured: true,
    isNew: true,
  },
  {
    slug: "tocofre-e",
    name: "Tocofre-E",
    salt: "Natural Vitamin E Softgel Capsules",
    description: "A natural source of Vitamin E that supports skin health, heart health and immune function.",
    buyUrl: "https://www.1mg.com/otc/tocofre-e-capsule-otc947380",
    image: "/img/products/tocofree_frunt.jpeg",
    size: [1600, 756],
    pack: "box",
    category: "Vitamins & wellness",
    accent: "#22c55e",
    featured: true,
  },
  {
    slug: "innowell",
    name: "Innowell",
    salt: "Isabgol Husk & Bel Powder",
    description: "A fibre-rich supplement with natural herbal ingredients that aids digestion and relieves constipation.",
    buyUrl: "https://www.1mg.com/otc/innowell-powder-otc947398",
    image: "/img/products/innowell_f.jpg",
    size: [549, 799],
    pack: "jar",
    category: "Gastro care",
    accent: "#ef4444",
    featured: true,
  },
  {
    slug: "zwell",
    name: "Zwell",
    salt: "Methylcobalamin, Multivitamin & Multimineral Tablets",
    description: "A multivitamin formula enriched with methylcobalamin and zinc to support nerve health and immunity.",
    buyUrl: null,
    image: "/img/products/zwell.jpg",
    size: [2880, 1735],
    pack: "box",
    category: "Vitamins & wellness",
    accent: "#6366f1",
  },
  {
    slug: "dopivit-plus-renal",
    name: "Dopivit +",
    salt: "High Protein – Complete Renal Nutrition",
    description: "A specialised nutritional drink formulated for people with kidney-related health concerns.",
    buyUrl: null,
    image: "/img/products/dopivit-renal.jpg",
    size: [779, 1364],
    pack: "jar",
    category: "Nutrition",
    accent: "#0ea5e9",
    isNew: true,
  },
  {
    slug: "dopivit-p",
    name: "Dopivit-P",
    salt: "Protein Powder with Milk Protein, Carbohydrates & DHA",
    description: "A nutritional supplement with milk protein, carbohydrates, vitamins, minerals and DHA to support overall growth and development.",
    buyUrl: "https://www.1mg.com/otc/dopivit-p-protein-powder-chocolate-otc947387",
    image: "/img/products/dopivit-p_1.jpg",
    size: [912, 1550],
    pack: "jar",
    category: "Nutrition",
    accent: "#d97706",
    featured: true,
  },
  {
    slug: "dopivit-plus",
    name: "Dopivit-Plus",
    salt: "Ginseng & Multimineral Softgel Capsules",
    description: "A revitalising supplement with ginseng and multiminerals to boost energy and immunity.",
    buyUrl: "https://www.1mg.com/otc/dopivit-plus-dopivit-plus-capsule-otc947383",
    image: "/img/products/dopivit-plus-caps.jpg",
    size: [2000, 1333],
    pack: "box",
    category: "Vitamins & wellness",
    accent: "#f97316",
  },
  {
    slug: "laxit-90",
    name: "Laxit-90",
    salt: "Lactitol Monohydrate & Ispaghula Husk Powder",
    description: "A gentle, sugar-free orange-flavoured laxative that eases bowel movement and relieves chronic constipation.",
    buyUrl: null,
    image: "/img/products/laxit.jpg",
    size: [2160, 2764],
    pack: "jar",
    category: "Gastro care",
    accent: "#f97316",
    isNew: true,
  },
];

export const FEATURED = PRODUCTS.filter((p) => p.featured);
export const NEW_LAUNCHES = PRODUCTS.filter((p) => p.isNew);

export function enquiryHref(product?: string) {
  const subject = product ? `Enquiry about ${product}` : "Enquiry";
  return `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}`;
}
