import {
  siAngular,
  siCapacitor,
  siElectron,
  siExpress,
  siGit,
  siGithub,
  siJavascript,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siReact,
  siShopify,
  siSqlite,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siWoocommerce,
  siWordpress,
} from "simple-icons";

export type BrandIcon = { path: string; hex: string };

/** Brand logos (simple-icons, CC0). Keys are referenced from data/portfolio.ts. */
export const brandIcons = {
  mongodb: siMongodb,
  express: siExpress,
  angular: siAngular,
  react: siReact,
  node: siNodedotjs,
  next: siNextdotjs,
  typescript: siTypescript,
  javascript: siJavascript,
  supabase: siSupabase,
  electron: siElectron,
  capacitor: siCapacitor,
  sqlite: siSqlite,
  tailwind: siTailwindcss,
  shopify: siShopify,
  wordpress: siWordpress,
  woocommerce: siWoocommerce,
  git: siGit,
  github: siGithub,
} satisfies Record<string, BrandIcon>;

export type BrandKey = keyof typeof brandIcons;

/** Near-black brand colours (Next.js, Express, GitHub…) would vanish on dark backgrounds: use theme text colour instead. */
export function brandColor(hex: string): string | null {
  const n = parseInt(hex, 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return lum < 0.22 ? null : `#${hex}`;
}
