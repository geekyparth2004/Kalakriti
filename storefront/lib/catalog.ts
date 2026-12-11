export type Product = {
  slug?: string;
  heading?: string;
  images?: string[];
  stock?: number | null;
  id: string;
  name: string;
  price: number;
  material: string;
  description: string;
  tags: string[];
};

type Entry = [string, string, number, string, string, string];
const entries: Entry[] = [
  [
    "frame",
    "Gulab Botanical Photo Frame",
    1890,
    "Carved wood",
    "A warm gilt border winds around the opening in a pattern of leaves and tiny flowers. Stand it on a desk or a bedside table with a favourite photograph.",
    "decor photo-frames premium-collection gifting gifts-for-home new-arrivals",
  ],
  [
    "bookends",
    "Gaj Elephant Bookends",
    3290,
    "Brass and stone",
    "Two small elephants face each other across the bookshelf. Dark stone plinths set off the warm colour of the sculpted figures.",
    "decor bookends figurines premium-collection gifting gifts-for-home new-arrivals",
  ],
  [
    "vase",
    "Gul Nakashi Brass Vase",
    2490,
    "Brass",
    "A narrow neck opens into a rounded body covered in a trailing floral pattern. Display it on its own or with a few dry stems.",
    "decor vases premium-collection gifting gifts-for-home",
  ],
  [
    "horse",
    "Ashva Stallion Figurine",
    2790,
    "Brass",
    "A raised foreleg and a sweep of mane give this standing horse a sense of movement. Its stepped base sits neatly on a console.",
    "decor figurines horses premium-collection new-arrivals",
  ],
  [
    "diya",
    "Kamal Lotus Diya",
    890,
    "Brass",
    "Overlapping lotus petals cradle a shallow central bowl. A small accent for a prayer shelf, mantel or festive table.",
    "decor candle-holders gifting gifts-for-home",
  ],
  [
    "ganesha",
    "Padma Ganesha Idol",
    3490,
    "Brass",
    "Seated upon a tiered lotus base, Ganesha wears an intricately patterned crown framed by open lotus flowers.",
    "god-idols ganesh-idols brass-god-idols gifting devotional-gifts premium-collection",
  ],
  [
    "krishna",
    "Bansuri Krishna Idol",
    2990,
    "Brass",
    "A standing Krishna rests his flute between his hands. The slender silhouette and circular plinth suit a compact shrine.",
    "god-idols krishna-idols brass-god-idols gifting devotional-gifts",
  ],
  [
    "bottle",
    "Tamra Hammered Copper Bottle",
    1690,
    "Copper",
    "A hammered surface catches the light from every angle. The slender cylindrical shape is finished with a matching screw cap.",
    "kitchen-dining drinkware copper-utensils gifting drinkware-gifts",
  ],
  [
    "kadai",
    "Kansa Brass Serving Kadai",
    2390,
    "Brass",
    "Two curved handles frame a hammered serving bowl. Bring it to the table with a side dish or use it as a centrepiece.",
    "kitchen-dining cookware brass-utensils new-arrivals",
  ],
  [
    "sun",
    "Surya Sun Wall Plaque",
    2090,
    "Brass",
    "A calm face is surrounded by a ring of individually shaped rays. Warm metal gives a plain wall a distinct focal point.",
    "wall-decor decor figurines gifting gifts-for-home",
  ],
  [
    "birdbath",
    "Chidiya Garden Birdbath",
    2890,
    "Cast stone",
    "Two stone birds perch on opposite edges of a leaf-textured bowl. Place it on a level surface in a shaded corner of the garden.",
    "decor garden-decor",
  ],
  [
    "tumblers",
    "Tamra Copper Tumbler Pair",
    1590,
    "Copper",
    "Two hammered copper cups nestle in a lined presentation box. A matched pair for a bedside table or a housewarming gift.",
    "kitchen-dining drinkware copper-utensils sets-combos gifting drinkware-gifts",
  ],
  [
    "dashboard",
    "Siddhi Dashboard Ganesha",
    1290,
    "Brass",
    "This small seated Ganesha has a rounded base and a softly curved trunk. A compact devotional accent for a desk or a securely mounted dashboard.",
    "god-idols car-idols car-ganesh ganesh-idols brass-god-idols devotional-gifts",
  ],
  [
    "hanuman",
    "Dhyana Hanuman Idol",
    1890,
    "Brass",
    "Hanuman sits in meditation, with his hands resting in his lap. Sculpted details pick out the crown and prayer beads.",
    "god-idols car-idols car-hanuman hanuman-idols brass-god-idols devotional-gifts",
  ],
  [
    "shiva",
    "Chandra Shiva Idol",
    2490,
    "Silver-plated metal",
    "A crescent moon rests above the coiled hair of this meditating Shiva. A softly lustrous finish highlights the details of the figure.",
    "god-idols car-idols car-shiva shiva-idols silver-plated premium-collection",
  ],
  [
    "laxmi",
    "Shri Lakshmi Lotus Idol",
    2790,
    "Brass",
    "Lakshmi sits upon a layered lotus with a floral halo behind her. Raised lotus blossoms balance the composition.",
    "god-idols laxmi-idols brass-god-idols gifting devotional-gifts",
  ],
  [
    "saraswati",
    "Veena Saraswati Idol",
    2990,
    "Brass",
    "The long neck of a veena crosses the seated goddess. Fine lines trace fabric, jewellery and the feathers of her companion.",
    "god-idols saraswati-idols brass-god-idols devotional-gifts",
  ],
  [
    "mandir",
    "Jharokha Tabletop Mandir",
    4890,
    "Wood",
    "A carved arch frames a quiet open niche. Place a small idol or a treasured object inside this freestanding wooden shrine.",
    "god-idols temples decor premium-collection",
  ],
  [
    "clock",
    "Samay Brass Table Clock",
    2190,
    "Brass and glass",
    "A simple cream dial sits within a rounded brass case. A ring finial and slim hands lend this clock its understated silhouette.",
    "decor clocks gifting gifts-for-home new-arrivals",
  ],
  [
    "tissue",
    "Bel Carved Tissue Holder",
    1390,
    "Wood",
    "Vines and leaves run along the sides of this rectangular wooden cover, adding a decorative detail to an everyday table setting.",
    "decor tissue-holders",
  ],
  [
    "flag",
    "Tiranga Desk Flag",
    990,
    "Fabric and brass",
    "A small Indian tricolour on a brass-tone pedestal for a study, reception desk or office display.",
    "national-symbols-flags gifting",
  ],
  [
    "bust",
    "Bhagat Singh Desk Bust",
    1990,
    "Bronze-finish resin",
    "A portrait bust with a tilted fedora and a dark bronze finish. A compact tribute for a shelf or study.",
    "car-idols freedom-fighters national-symbols-flags figurines decor",
  ],
  [
    "bal-krishna",
    "Makhan Bal Krishna",
    1490,
    "Brass",
    "A crawling Krishna holds a round of butter in one hand. The low profile sits comfortably on a small prayer shelf.",
    "god-idols krishna-idols bal-murti car-idols brass-god-idols gifting devotional-gifts",
  ],
  [
    "thali",
    "Pital Brass Thali Set",
    3190,
    "Brass",
    "Three small bowls sit on a circular brass platter. The matching pieces make a coordinated place setting for a special meal.",
    "kitchen-dining brass-utensils sets-combos gifting new-arrivals",
  ],
];
export const products: Product[] = entries.map(
  ([id, name, price, material, description, tags]) => ({
    id,
    name,
    price,
    material,
    description,
    tags: tags.split(" "),
  }),
);
export const productById = new Map(products.map((p) => [p.id, p]));
export const money = (value: number) => "₹" + value.toLocaleString("en-IN");
export const photo = (id: string) => "/images/" + id + ".webp";
export const productUrl = (p: Product) =>
  "/products/" + (p.slug ?? p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"));
export type Menu = {
  name: string;
  slug: string;
  children?: [string, string][];
};
export const menus: Menu[] = [
  { name: "New Arrivals", slug: "new-arrivals" },
  {
    name: "Decor",
    slug: "decor",
    children: [
      ["Figurines", "figurines"],
      ["Garden Decor", "garden-decor"],
      ["Candle Holders", "candle-holders"],
      ["Clocks", "clocks"],
      ["Vases", "vases"],
      ["Photo Frames", "photo-frames"],
      ["Bookends", "bookends"],
      ["Horses Collection", "horses"],
      ["Tissue Holders", "tissue-holders"],
    ],
  },
  {
    name: "Kitchen & Dining",
    slug: "kitchen-dining",
    children: [
      ["Drinkware", "drinkware"],
      ["Brass Utensils", "brass-utensils"],
      ["Cookware", "cookware"],
      ["Copper Utensils", "copper-utensils"],
      ["Sets & Combos", "sets-combos"],
    ],
  },
  { name: "Wall Decor", slug: "wall-decor" },
  {
    name: "God Idols",
    slug: "god-idols",
    children: [
      ["Brass God Idols", "brass-god-idols"],
      ["Hanuman Idols", "hanuman-idols"],
      ["Lakshmi Idols", "laxmi-idols"],
      ["Ganesh Idols", "ganesh-idols"],
      ["Shiva Idols", "shiva-idols"],
      ["Krishna Idols", "krishna-idols"],
      ["Saraswati Idols", "saraswati-idols"],
      ["Temples", "temples"],
      ["Bal Murti Collection", "bal-murti"],
    ],
  },
  {
    name: "Car Idols",
    slug: "car-idols",
    children: [
      ["Shiva Idols", "car-shiva"],
      ["Hanuman Idols", "car-hanuman"],
      ["Ganesh Idols", "car-ganesh"],
      ["Bal Murti Collection", "bal-murti"],
      ["Freedom Fighters", "freedom-fighters"],
    ],
  },
  {
    name: "Premium Collection",
    slug: "premium-collection",
    children: [
      ["Pure Silver", "pure-silver"],
      ["Silver Plated", "silver-plated"],
      ["Brass God Idols", "brass-god-idols"],
    ],
  },
  {
    name: "Gifting",
    slug: "gifting",
    children: [
      ["Decor", "gifts-for-home"],
      ["God Idols", "devotional-gifts"],
      ["Drinkware", "drinkware-gifts"],
    ],
  },
  { name: "National Symbols & Flags", slug: "national-symbols-flags" },
];
export const collectionNames: Record<string, string> = { all: "All Products" };
for (const menu of menus) {
  collectionNames[menu.slug] = menu.name;
  for (const [name, slug] of menu.children || []) collectionNames[slug] = name;
}
export const collectionUrl = (slug: string) => "/collections/" + slug;
export function inCollection(slug: string, items: Product[] = products) {
  return slug === "all" ? items : items.filter((p) => p.tags.includes(slug));
}
export function findProducts(query: string, items: Product[] = products) {
  const words = query.trim().toLowerCase().split(/\s+/);
  return items.filter((p) =>
    words.every((word) =>
      (p.name + " " + p.material + " " + p.tags.join(" ").replaceAll("-", " "))
        .toLowerCase()
        .includes(word),
    ),
  );
}
export const giftFee = 100;
export type CartLine = { id: string; qty: number; gift: boolean };
export function isLine(item: unknown): item is CartLine {
  if (!item || typeof item !== "object") return false;
  const line = item as CartLine;
  return (
    typeof line.id === "string" &&
    line.id.length > 0 &&
    line.id.length <= 80 &&
    Number.isInteger(line.qty) &&
    line.qty >= 1 &&
    line.qty <= 20 &&
    typeof line.gift === "boolean"
  );
}
export function linePrice(line: CartLine, byId = productById) {
  return (
    ((byId.get(line.id)?.price ?? 0) + (line.gift ? giftFee : 0)) * line.qty
  );
}
