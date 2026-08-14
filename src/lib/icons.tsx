import type { ElementType } from "react";
import {
  // Discover / navigation cards
  Bed,
  Gift,
  Utensils,
  Leaf,
  Camera,
  Sparkles,
  // Feature cards
  Home,
  TreePine,
  MapPin,
  Tag,
  Cake,
  Armchair,
  Heart,
  Users,
  // Feature stats
  Star,
  // Room amenities
  Wifi,
  Snowflake,
  MonitorPlay,
  Coffee,
  Refrigerator,
  LayoutTemplate,
  Bath,
  Droplets,
} from "lucide-react";

/**
 * Single registry mapping data-file icon slugs to Lucide icons.
 * Use `getIcon(slug, fallback)` everywhere instead of per-component maps.
 */
export const iconMap: Record<string, ElementType> = {
  // Discover / navigation cards
  bed: Bed,
  party: Gift,
  restaurant: Utensils,
  tree: Leaf,
  camera: Camera,
  sparkles: Sparkles,

  // Feature cards
  home: Home,
  nature: TreePine,
  convenient: MapPin,
  "one-price": Tag,
  celebrations: Cake,
  comfort: Armchair,
  memories: Heart,
  "group-stays": Users,

  // Feature stats
  years: Leaf,
  guests: Users,
  cities: MapPin,
  rating: Star,

  // Room amenities
  wifi: Wifi,
  "air-conditioning": Snowflake,
  "smart-tv": MonitorPlay,
  "coffee-machine": Coffee,
  "mini-fridge": Refrigerator,
  "garden-view": TreePine,
  "private-terrace": LayoutTemplate,
  "luxury-bathtub": Bath,
  "premium-toiletries": Droplets,
};

/** Resolve a slug to an icon, falling back when the slug is unknown. */
export function getIcon(slug?: string, fallback: ElementType = Sparkles) {
  return (slug ? iconMap[slug] : undefined) ?? fallback;
}
