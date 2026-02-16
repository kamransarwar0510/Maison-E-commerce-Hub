import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";
import product7 from "@/assets/product-7.jpg";
import product8 from "@/assets/product-8.jpg";

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
  details: string[];
}

export const products: Product[] = [
  {
    id: "1",
    name: "Linen Tote Bag",
    price: 89,
    category: "Accessories",
    description: "Hand-stitched natural linen tote with raw edge details. Perfectly imperfect for everyday use.",
    image: product1,
    details: ["100% organic linen", "Hand-stitched seams", "Interior pocket", "Dimensions: 38 × 42 cm"],
  },
  {
    id: "2",
    name: "Terracotta Vessel",
    price: 145,
    category: "Home",
    description: "Handcrafted ceramic vase with a warm terracotta glaze. Each piece is uniquely shaped by artisan hands.",
    image: product2,
    details: ["Hand-thrown ceramic", "Terracotta glaze finish", "Watertight interior", "Height: 22 cm"],
  },
  {
    id: "3",
    name: "Botanical Soap Set",
    price: 42,
    category: "Body",
    description: "Cold-pressed artisan soap bars infused with botanicals and essential oils. Gentle on skin.",
    image: product3,
    details: ["Set of 2 bars", "Cold-pressed method", "Essential oil blend", "Weight: 120g each"],
  },
  {
    id: "4",
    name: "Arc Necklace",
    price: 195,
    category: "Jewelry",
    description: "Minimalist gold arc pendant on a delicate chain. A quiet statement of elegance.",
    image: product4,
    details: ["18k gold plated", "Hypoallergenic", "Chain length: 45 cm", "Handmade"],
  },
  {
    id: "5",
    name: "Amber Candle",
    price: 58,
    category: "Home",
    description: "Hand-poured soy wax candle in an amber glass jar. Notes of cedar, vanilla, and warm spice.",
    image: product5,
    details: ["100% soy wax", "Cotton wick", "Burn time: 45 hours", "Weight: 280g"],
  },
  {
    id: "6",
    name: "Linen Throw",
    price: 165,
    category: "Home",
    description: "Soft-washed linen throw blanket with fringed edges. The perfect layer of comfort.",
    image: product6,
    details: ["100% stonewashed linen", "OEKO-TEX certified", "Dimensions: 140 × 200 cm", "Machine washable"],
  },
  {
    id: "7",
    name: "Olive Wood Bowl",
    price: 78,
    category: "Home",
    description: "Carved from a single piece of olive wood, each bowl features unique natural grain patterns.",
    image: product7,
    details: ["Solid olive wood", "Food-safe finish", "Diameter: 18 cm", "Hand-carved"],
  },
  {
    id: "8",
    name: "Dried Botanical Arrangement",
    price: 125,
    category: "Home",
    description: "Curated arrangement of preserved botanicals in a handmade ceramic vessel. Lasts for years.",
    image: product8,
    details: ["Preserved flowers", "Ceramic vessel included", "Height: ~35 cm", "No maintenance needed"],
  },
];

export const categories = ["All", "Home", "Accessories", "Body", "Jewelry"];
