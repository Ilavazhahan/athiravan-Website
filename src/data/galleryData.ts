
export type GalleryProduct = {
  id: string;
  category: string;
  name: string;
  type: string;
  description: string;
  images: string[];
};

export const categories = [
  { id: "all", label: "All" },
  { id: "tabletop", label: "Table-top" },
  { id: "poultry", label: "Poultry & livestock" },
  { id: "platform", label: "Platform & industrial" },
  { id: "precision", label: "Precision" },
];

export const galleryProducts: GalleryProduct[] = [
  // TABLE-TOP — 12 PRODUCTS

  {
    id: "sspole",
    category: "tabletop",
    name: "Stainless Pole Display Scale",
    type: "TABLE-TOP · STAINLESS · POLE",
    description:
      "Stainless body and pan with a raised pole display, so customers watch the reading as you weigh.",
    images: ["20.webp", "21.webp", "22.webp", "23.webp", "35.webp", "36.webp"],
  },
  {
    id: "whpole",
    category: "tabletop",
    name: "White Pole Display Scale",
    type: "TABLE-TOP · MOULDED · POLE",
    description:
      "Moulded white body, stainless pan and a pole display facing the customer.",
    images: ["32.webp", "33.webp", "34.webp", "77.webp", "78.webp", "116.webp"],
  },
  {
    id: "pc",
    category: "tabletop",
    name: "Price Computing Scale",
    type: "TABLE-TOP · STAINLESS",
    description:
      "Weight, price and total on three bright displays, with a full keypad for the counter.",
    images: ["p2.webp", "p3.webp", "p4.webp", "p5.webp"],
  },
  {
    id: "pcp",
    category: "tabletop",
    name: "Price Computing with Pole Display",
    type: "TABLE-TOP · STAINLESS · POLE",
    description:
      "Everything the counter scale does, plus a raised display so customers see the reading too.",
    images: ["p6.webp", "p7.webp", "p8.webp"],
  },
  {
    id: "pole",
    category: "tabletop",
    name: "Pole Display Table-top Scale",
    type: "TABLE-TOP · ABS BODY · POLE",
    description:
      "A light, simple weighing scale with displays on both the body and the pole.",
    images: ["p15.webp", "p16.webp", "p17.webp"],
  },
  {
    id: "ss",
    category: "tabletop",
    name: "Stainless Table-top Scale",
    type: "TABLE-TOP · STAINLESS",
    description:
      "Full stainless body with a front keypad and a rear display for the customer.",
    images: ["28.webp", "29.webp", "30.webp", "31.webp", "37.webp", "38.webp", "39.webp", "56.webp"],
  },
  {
    id: "white",
    category: "tabletop",
    name: "White Table-top Scale",
    type: "TABLE-TOP · MOULDED",
    description:
      "Clean white body, stainless pan, and a second display on the back.",
    images: ["24.webp", "25.webp", "26.webp", "27.webp"],
  },
  {
    id: "pearl",
    category: "tabletop",
    name: "Pearl Table-top Scale",
    type: "TABLE-TOP · COLOUR SERIES",
    description:
      "Pearl-grey body with a bright blue panel and rear customer display.",
    images: ["44.webp", "45.webp", "46.webp", "47.webp"],
  },
  {
    id: "blue",
    category: "tabletop",
    name: "Blue Table-top Scale",
    type: "TABLE-TOP · COLOUR SERIES",
    description:
      "Bold blue body with stainless pan — easy to spot on a busy counter.",
    images: ["48.webp", "49.webp", "50.webp", "51.webp"],
  },
  {
    id: "rose",
    category: "tabletop",
    name: "Rose Table-top Scale",
    type: "TABLE-TOP · COLOUR SERIES",
    description:
      "Rose body, blue panel and keypad, with a customer display at the back.",
    images: ["40.webp", "41.webp", "42.webp", "43.webp"],
  },
  {
    id: "red",
    category: "tabletop",
    name: "Red Table-top Scale",
    type: "TABLE-TOP · COLOUR SERIES",
    description:
      "Bright red body with stainless pan and displays on both sides.",
    images: ["52.webp", "53.webp", "54.webp", "55.webp"],
  },
  {
    id: "round",
    category: "tabletop",
    name: "Round-Key Table-top Scale",
    type: "TABLE-TOP · MOULDED",
    description:
      "Compact moulded body with round push keys and a rear display.",
    images: ["63.webp", "64.webp", "65.webp", "66.webp"],
  },

  // POULTRY & LIVESTOCK — 6 PRODUCTS

  {
    id: "chq",
    category: "poultry",
    name: "Chequered Chicken Scale",
    type: "POULTRY · CHEQUERED STEEL",
    description:
      "Black chequered deck on a raised steel frame, with the indicator tucked underneath.",
    images: [
      "73.webp", "74.webp", "75.webp", "76.webp", "85.webp",
      "86.webp", "87.webp", "88.webp", "89.webp", "90.webp",
      "91.webp", "92.webp", "93.webp", "94.webp", "95.webp",
    ],
  },
  {
    id: "sschk",
    category: "poultry",
    name: "Stainless-top Chicken Scale",
    type: "POULTRY · STAINLESS DECK",
    description:
      "Stainless deck you can wash down, on a sturdy black frame.",
    images: [
      "70.webp", "71.webp", "72.webp", "79.webp", "80.webp",
      "81.webp", "82.webp", "83.webp", "84.webp",
    ],
  },
  {
    id: "bluechk",
    category: "poultry",
    name: "Blue Chicken Scale",
    type: "POULTRY · COLOUR FRAME",
    description:
      "Blue frame and deck with a carry handle and front indicator.",
    images: ["57.webp", "58.webp", "59.webp"],
  },
  {
    id: "orgchk",
    category: "poultry",
    name: "Orange Chicken Scale",
    type: "POULTRY · COLOUR FRAME",
    description:
      "Orange frame and deck with a carry handle and front indicator.",
    images: ["60.webp", "61.webp", "62.webp"],
  },
  {
    id: "wide",
    category: "poultry",
    name: "Wide Chequered Platform",
    type: "POULTRY · WIDE DECK",
    description:
      "A wider, lower chequered deck for crates and larger loads.",
    images: ["67.webp", "68.webp", "69.webp", "113.webp", "114.webp", "115.webp"],
  },
  {
    id: "cage",
    category: "poultry",
    name: "Livestock Cage Scale",
    type: "LIVESTOCK · CAGE PLATFORM",
    description:
      "Barred cage on a weighing platform with a raised indicator — for goats, sheep and calves.",
    images: ["96.webp", "97.webp", "98.webp", "99.webp"],
  },

  // PLATFORM & INDUSTRIAL — 6 PRODUCTS

  {
    id: "rail",
    category: "platform",
    name: "Stainless Platform with Handrail",
    type: "PLATFORM · STAINLESS",
    description:
      "Stainless deck, handrail and a tall indicator column for sacks and cartons.",
    images: ["104.webp", "105.webp", "106.webp", "110.webp", "111.webp", "112.webp"],
  },
  {
    id: "ssp",
    category: "platform",
    name: "Stainless Platform Scale",
    type: "PLATFORM · SS DECK",
    description:
      "Stainless deck and pillar with a metal indicator box, for shops and clean floors.",
    images: ["p9.webp", "p10.webp", "p11.webp"],
  },
  {
    id: "ssa",
    category: "platform",
    name: "Platform Scale, ABS Indicator",
    type: "PLATFORM · SS DECK",
    description:
      "Stainless platform paired with a moulded indicator on a tilting mount.",
    images: ["p12.webp", "p13.webp", "p14.webp"],
  },
  {
    id: "hd",
    category: "platform",
    name: "Heavy-Duty Chequered Platform",
    type: "PLATFORM · CHEQUERED STEEL",
    description:
      "Chequered steel deck and tubular frame, built for sacks and godown floors.",
    images: ["p18.webp", "p19.webp", "p1.webp"],
  },
  {
    id: "floor",
    category: "platform",
    name: "Floor Platform Scale",
    type: "PLATFORM · FLOOR / LOW PROFILE",
    description:
      "Low chequered deck on four load cells — roll heavy loads straight on.",
    images: ["102.webp", "103.webp", "100.webp", "101.webp"],
  },
  {
    id: "col",
    category: "platform",
    name: "Indicator Column Stand",
    type: "ACCESSORY · INDICATOR STAND",
    description:
      "Free-standing column that lifts the indicator to eye level beside a floor platform.",
    images: ["107.webp", "108.webp", "109.webp"],
  },

  // PRECISION — 1 PRODUCT

  {
    id: "prec",
    category: "precision",
    name: "Precision Balance",
    type: "PRECISION · JEWELLERY & LAB",
    description:
      "Glass draft shield, round pan and fine readout for gold, gems and lab work — with an optional customer display.",
    images: [
      "118.webp", "117.webp", "119.webp", "120.webp",
      "121.webp", "122.webp", "123.webp", "124.webp",
    ],
  },
];
