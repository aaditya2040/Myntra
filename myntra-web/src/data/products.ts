import type { Product } from '@/types';

// Deterministic, always-loading product photography via picsum seeds.
const img = (seed: string, n = 1) =>
  Array.from({ length: n }, (_, i) => `https://picsum.photos/seed/${seed}-${i}/500/625`);

const SIZES_APPAREL = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const SIZES_SHOES = ['6', '7', '8', '9', '10', '11'];
const SIZES_FREE = ['Free Size'];

interface Seed {
  id: string;
  title: string;
  brand: string;
  gender: Product['gender'];
  category: string;
  subCategory: string;
  seed: string;
  mrp: number;
  discount: number;
  sizes?: string[];
  colors?: string[];
  rating?: number;
  ratingCount?: number;
  tags?: string[];
  trending?: boolean;
  bestseller?: boolean;
  dealOfDay?: boolean;
}

const SEEDS: Seed[] = [
  // MEN
  { id: 'm1', title: 'Slim Fit Casual Cotton Shirt', brand: 'Roadster', gender: 'men', category: 'Shirts', subCategory: 'Casual', seed: 'menshirt1', mrp: 1999, discount: 50, trending: true, bestseller: true, dealOfDay: true },
  { id: 'm2', title: 'Tailored Fit Formal Oxford Shirt', brand: 'Arrow', gender: 'men', category: 'Shirts', subCategory: 'Formal', seed: 'menoxford', mrp: 2999, discount: 40, bestseller: true },
  { id: 'm3', title: 'Slim Fit Stretchable Jeans', brand: 'Levis', gender: 'men', category: 'Jeans', subCategory: 'Slim', seed: 'menjeans1', mrp: 3999, discount: 45, trending: true },
  { id: 'm4', title: 'Tapered Fit Chino Trousers', brand: 'Allen Solly', gender: 'men', category: 'Trousers', subCategory: 'Chinos', seed: 'menchino', mrp: 2499, discount: 35 },
  { id: 'm5', title: 'Graphic Print Round Neck T-Shirt', brand: 'HRX by Hrithik Roshan', gender: 'men', category: 'T-Shirts', subCategory: 'Casual', seed: 'mentee1', mrp: 1299, discount: 55, bestseller: true, dealOfDay: true },
  { id: 'm6', title: 'Pure Cotton Band Collar Kurta', brand: 'Manyavar', gender: 'men', category: 'Ethnic Wear', subCategory: 'Kurta', seed: 'menkurta', mrp: 3499, discount: 30, trending: true },
  { id: 'm7', title: 'Lightweight Running Sneakers', brand: 'Nike', gender: 'men', category: 'Shoes', subCategory: 'Sports', seed: 'mensneaker1', mrp: 4999, discount: 40, sizes: SIZES_SHOES, bestseller: true },
  { id: 'm8', title: 'Leather Derby Formal Shoes', brand: 'Hush Puppies', gender: 'men', category: 'Shoes', subCategory: 'Formal', seed: 'menderby', mrp: 5999, discount: 35, sizes: SIZES_SHOES },
  { id: 'm9', title: 'Quilted Bomber Jacket', brand: 'Tommy Hilfiger', gender: 'men', category: 'Jackets', subCategory: 'Bomber', seed: 'menjacket', mrp: 6999, discount: 50, trending: true },
  { id: 'm10', title: 'Analog Stainless Steel Watch', brand: 'Fossil', gender: 'men', category: 'Watches', subCategory: 'Analog', seed: 'menwatch', mrp: 8999, discount: 25, sizes: SIZES_FREE, bestseller: true },

  // WOMEN
  { id: 'w1', title: 'Floral Print A-Line Maxi Dress', brand: 'AND', gender: 'women', category: 'Dresses', subCategory: 'Maxi', seed: 'womendress1', mrp: 3999, discount: 45, trending: true, bestseller: true, dealOfDay: true },
  { id: 'w2', title: 'Embroidered Anarkali Kurti Set', brand: 'Libas', gender: 'women', category: 'Ethnic Wear', subCategory: 'Anarkali', seed: 'womenkurti1', mrp: 4999, discount: 50, trending: true },
  { id: 'w3', title: 'High-Rise Skinny Fit Jeans', brand: 'Levis', gender: 'women', category: 'Jeans', subCategory: 'Skinny', seed: 'womenjeans1', mrp: 3499, discount: 40, bestseller: true },
  { id: 'w4', title: 'Cotton Blend Straight Kurta', brand: 'W', gender: 'women', category: 'Ethnic Wear', subCategory: 'Kurta', seed: 'womenkurta2', mrp: 1799, discount: 55, dealOfDay: true },
  { id: 'w5', title: 'Wrap Front Midi Wrap Dress', brand: 'Vero Moda', gender: 'women', category: 'Dresses', subCategory: 'Midi', seed: 'womendress2', mrp: 2799, discount: 35, trending: true },
  { id: 'w6', title: 'Oversized Cotton Casual T-Shirt', brand: 'Dressberry', gender: 'women', category: 'T-Shirts', subCategory: 'Oversized', seed: 'womentee1', mrp: 999, discount: 60, bestseller: true },
  { id: 'w7', title: 'Block Heel Sandals', brand: 'Mochi', gender: 'women', category: 'Shoes', subCategory: 'Heels', seed: 'womenheels', mrp: 2499, discount: 40, sizes: SIZES_SHOES, trending: true },
  { id: 'w8', title: 'Canvas Slip-On Sneakers', brand: 'Converse', gender: 'women', category: 'Shoes', subCategory: 'Sneakers', seed: 'womensneaker', mrp: 3999, discount: 30, sizes: SIZES_SHOES, bestseller: true },
  { id: 'w9', title: 'Banarasi Silk Saree with Blouse', brand: 'Kalaniketan', gender: 'women', category: 'Ethnic Wear', subCategory: 'Saree', seed: 'womensaree', mrp: 7999, discount: 45, trending: true },
  { id: 'w10', title: 'Tailored Fit Blazer', brand: 'Zara', gender: 'women', category: 'Blazers', subCategory: 'Formal', seed: 'womenblazer', mrp: 5999, discount: 25 },
  { id: 'w11', title: 'Crossbody Quilted Handbag', brand: 'Lavie', gender: 'women', category: 'Bags', subCategory: 'Crossbody', seed: 'womenbag', mrp: 2999, discount: 50, sizes: SIZES_FREE, bestseller: true },
  { id: 'w12', title: 'Statement Layered Necklace Set', brand: 'Voylla', gender: 'women', category: 'Jewellery', subCategory: 'Necklace', seed: 'womennecklace', mrp: 1999, discount: 65, sizes: SIZES_FREE, dealOfDay: true },

  // KIDS
  { id: 'k1', title: 'Graphic Print Boys T-Shirt', brand: 'United Colors of Benetton', gender: 'kids', category: 'T-Shirts', subCategory: 'Boys', seed: 'kidtee1', mrp: 899, discount: 45, trending: true },
  { id: 'k2', title: 'Girls Floral Fit & Flare Dress', brand: 'United Colors of Benetton', gender: 'kids', category: 'Dresses', subCategory: 'Girls', seed: 'kiddress1', mrp: 1499, discount: 40, bestseller: true },
  { id: 'k3', title: 'Boys Denim Dungaree Set', brand: 'YK Jeans', gender: 'kids', category: 'Sets', subCategory: 'Boys', seed: 'kiddungaree', mrp: 1799, discount: 50, dealOfDay: true },
  { id: 'k4', title: 'Girls Cotton Leggings Pack of 2', brand: 'Cutecumber', gender: 'kids', category: 'Bottoms', subCategory: 'Girls', seed: 'kidleggings', mrp: 999, discount: 55, sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y'] },

  // HOME & LIVING
  { id: 'h1', title: 'Cotton Double Bedsheet with Pillow Covers', brand: 'Story@Home', gender: 'home', category: 'Bedding', subCategory: 'Bedsheets', seed: 'homebedsheet', mrp: 2499, discount: 60, sizes: SIZES_FREE, trending: true, bestseller: true },
  { id: 'h2', title: 'Ceramic Stoneware Dinner Plate Set', brand: 'Home Centre', gender: 'home', category: 'Dinnerware', subCategory: 'Plates', seed: 'homeplate', mrp: 1999, discount: 45, sizes: SIZES_FREE },
  { id: 'h3', title: 'Brass Table Lamp with Shade', brand: 'Exclusive Lane', gender: 'home', category: 'Lighting', subCategory: 'Lamps', seed: 'homelamp', mrp: 3999, discount: 35, sizes: SIZES_FREE, dealOfDay: true },
  { id: 'h4', title: 'Handwoven Cotton Throw Blanket', brand: 'Jaipur Fabric', gender: 'home', category: 'Decor', subCategory: 'Throws', seed: 'homethrow', mrp: 1799, discount: 50, sizes: SIZES_FREE },

  // BEAUTY
  { id: 'b1', title: 'Matte Liquid Lipstick Long Stay', brand: 'Maybelline New York', gender: 'beauty', category: 'Makeup', subCategory: 'Lipstick', seed: 'beautylip', mrp: 699, discount: 30, sizes: SIZES_FREE, trending: true, bestseller: true },
  { id: 'b2', title: 'Hydrating Vitamin C Face Serum', brand: 'The Ordinary', gender: 'beauty', category: 'Skincare', subCategory: 'Serum', seed: 'beautyserum', mrp: 1299, discount: 25, sizes: SIZES_FREE, dealOfDay: true },
  { id: 'b3', title: 'Floral Eau de Parfum 100ml', brand: 'Bvlgari', gender: 'beauty', category: 'Fragrance', subCategory: 'Perfume', seed: 'beautyperfume', mrp: 4999, discount: 40, sizes: SIZES_FREE, trending: true },
  { id: 'b4', title: 'Volumizing Mascara Waterproof', brand: 'Lakme', gender: 'beauty', category: 'Makeup', subCategory: 'Mascara', seed: 'beautymascara', mrp: 499, discount: 35, sizes: SIZES_FREE },

  // GEN Z
  { id: 'g1', title: 'Oversized Cargo Pants Baggy Fit', brand: 'Urban Monkey', gender: 'genz', category: 'Bottoms', subCategory: 'Cargo', seed: 'genzcargo', mrp: 2499, discount: 50, trending: true, bestseller: true, dealOfDay: true },
  { id: 'g2', title: 'Crop Hoodie Oversized Sweatshirt', brand: 'Bewakoof', gender: 'genz', category: 'Sweatshirts', subCategory: 'Hoodie', seed: 'genzhoodie', mrp: 1799, discount: 45, trending: true },
  { id: 'g3', title: 'Chunky Platform Sneakers', brand: 'Puma', gender: 'genz', category: 'Shoes', subCategory: 'Sneakers', seed: 'genzsneaker', mrp: 4499, discount: 40, sizes: SIZES_SHOES, bestseller: true },
  { id: 'g4', title: 'Bucket Hat Unisex Cotton', brand: 'Urban Monkey', gender: 'genz', category: 'Accessories', subCategory: 'Hats', seed: 'genzhat', mrp: 899, discount: 55, sizes: SIZES_FREE },
];

const DESCRIPTIONS: Record<string, string> = {
  default:
    'Crafted from premium materials for all-day comfort and lasting durability. A versatile staple designed to elevate your everyday wardrobe with a modern, refined silhouette.',
};

const SPEC_MAP: Record<string, { label: string; value: string }[]> = {
  apparel: [
    { label: 'Fit', value: 'Slim Fit' },
    { label: 'Fabric', value: 'Cotton Blend' },
    { label: 'Care', value: 'Machine Wash Cold' },
    { label: 'Country of Origin', value: 'India' },
  ],
  shoes: [
    { label: 'Sole', value: 'Rubber' },
    { label: 'Upper', value: 'Synthetic' },
    { label: 'Closure', value: 'Lace-Up' },
    { label: 'Country of Origin', value: 'India' },
  ],
  default: [
    { label: 'Material', value: 'Premium' },
    { label: 'Warranty', value: '6 months' },
    { label: 'Country of Origin', value: 'India' },
  ],
};

function specsFor(s: Seed) {
  if (s.category === 'Shoes') return SPEC_MAP.shoes;
  if (['Shirts', 'Jeans', 'T-Shirts', 'Dresses', 'Kurta', 'Ethnic Wear', 'Trousers', 'Jackets', 'Blazers', 'Bottoms', 'Sweatshirts', 'Sets'].includes(s.category)) return SPEC_MAP.apparel;
  return SPEC_MAP.default;
}

export const PRODUCTS: Product[] = SEEDS.map((s) => {
  const price = Math.round(s.mrp * (1 - s.discount / 100));
  const images = img(s.seed, 4);
  return {
    id: s.id,
    title: s.title,
    brand: s.brand,
    gender: s.gender,
    category: s.category,
    subCategory: s.subCategory,
    image: images[0],
    images,
    price,
    mrp: s.mrp,
    discount: s.discount,
    sizes: s.sizes ?? SIZES_APPAREL,
    colors: s.colors ?? ['Multi'],
    rating: s.rating ?? Number((3.8 + Math.random() * 1.1).toFixed(1)),
    ratingCount: s.ratingCount ?? Math.floor(50 + Math.random() * 4000),
    description: DESCRIPTIONS.default,
    specifications: specsFor(s),
    tags: s.tags ?? [],
    trending: s.trending,
    bestseller: s.bestseller,
    dealOfDay: s.dealOfDay,
  };
});

export const CATEGORIES: { label: string; gender: Product['gender']; image: string; link: string }[] = [
  { label: 'Men', gender: 'men', image: 'https://picsum.photos/seed/cat-men/300/360', link: '/catalogue/men' },
  { label: 'Women', gender: 'women', image: 'https://picsum.photos/seed/cat-women/300/360', link: '/catalogue/women' },
  { label: 'Kids', gender: 'kids', image: 'https://picsum.photos/seed/cat-kids/300/360', link: '/catalogue/kids' },
  { label: 'Home & Living', gender: 'home', image: 'https://picsum.photos/seed/cat-home/300/360', link: '/catalogue/home' },
  { label: 'Beauty', gender: 'beauty', image: 'https://picsum.photos/seed/cat-beauty/300/360', link: '/catalogue/beauty' },
  { label: 'Gen Z', gender: 'genz', image: 'https://picsum.photos/seed/cat-genz/300/360', link: '/catalogue/genz' },
];

export const TRENDING_BRANDS = [
  { name: 'Roadster', image: 'https://picsum.photos/seed/brand-roadster/200/250' },
  { name: 'Levis', image: 'https://picsum.photos/seed/brand-levis/200/250' },
  { name: 'AND', image: 'https://picsum.photos/seed/brand-and/200/250' },
  { name: 'Nike', image: 'https://picsum.photos/seed/brand-nike/200/250' },
  { name: 'Libas', image: 'https://picsum.photos/seed/brand-libas/200/250' },
  { name: 'HRX', image: 'https://picsum.photos/seed/brand-hrx/200/250' },
  { name: 'Puma', image: 'https://picsum.photos/seed/brand-puma/200/250' },
  { name: 'Zara', image: 'https://picsum.photos/seed/brand-zara/200/250' },
];

export const HERO_BANNERS = [
  { id: 'h1', title: 'The Big Fashion Sale', subtitle: 'Up to 80% OFF on 6000+ brands', cta: 'Shop Now', link: '/catalogue/women', gradient: 'from-rose-500 via-brand-pink to-fuchsia-600' },
  { id: 'h2', title: 'Men\'s Wardrobe Refresh', subtitle: 'Min 50% off on shirts, jeans & more', cta: 'Explore Men', link: '/catalogue/men', gradient: 'from-slate-700 via-slate-800 to-ink-900' },
  { id: 'h3', title: 'Ethnic Edit', subtitle: 'Festive-ready styles starting ₹599', cta: 'Shop Ethnic', link: '/catalogue/women', gradient: 'from-amber-500 via-orange-500 to-rose-500' },
  { id: 'h4', title: 'Beauty Bonanza', subtitle: 'Flat 40% off + free gift on orders above ₹999', cta: 'Shop Beauty', link: '/catalogue/beauty', gradient: 'from-pink-400 via-rose-400 to-orange-300' },
];

export const DEAL_BANNERS = [
  { title: 'Flat 50% Off', subtitle: 'Top Wear', gradient: 'from-pink-100 to-rose-100', link: '/catalogue/men' },
  { title: 'Min 40% Off', subtitle: 'Bottom Wear', gradient: 'from-blue-100 to-indigo-100', link: '/catalogue/women' },
  { title: 'Up to 70% Off', subtitle: 'Footwear', gradient: 'from-amber-100 to-orange-100', link: '/catalogue/men' },
  { title: 'Best of Beauty', subtitle: 'Under ₹999', gradient: 'from-emerald-100 to-teal-100', link: '/catalogue/beauty' },
  { title: 'Home Essentials', subtitle: 'Min 50% Off', gradient: 'from-violet-100 to-purple-100', link: '/catalogue/home' },
  { title: 'Gen Z Picks', subtitle: 'Trending Now', gradient: 'from-fuchsia-100 to-pink-100', link: '/catalogue/genz' },
];

export function getProduct(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}

export function getByGender(gender: Product['gender']) {
  return PRODUCTS.filter((p) => p.gender === gender);
}

export function allBrands(gender?: Product['gender']) {
  const list = gender ? getByGender(gender) : PRODUCTS;
  return [...new Set(list.map((p) => p.brand))].sort();
}

export function allCategories(gender?: Product['gender']) {
  const list = gender ? getByGender(gender) : PRODUCTS;
  return [...new Set(list.map((p) => p.category))].sort();
}

export function allSizes(gender?: Product['gender']) {
  const list = gender ? getByGender(gender) : PRODUCTS;
  return [...new Set(list.flatMap((p) => p.sizes))].sort();
}
