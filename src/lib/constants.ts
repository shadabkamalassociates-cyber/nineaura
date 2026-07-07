export const BRAND = {
  name: "NINE AURA",
  tagline: "Radiant Skin. Confident You.",
  email: "shadab.shaikh.tech@gmail.com",
  phone: "+91 9310874216",
  instagram: "@shadab_shaikh787",
  instagramUrl: "https://instagram.com/shadab_shaikh787",
} as const;

export const COLORS = {
  navy: "#0D1B3E",
  gold: "#D4AF37",
  white: "#FFFFFF",
  cream: "#F8F5EF",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/shop", label: "Shop" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

export const STATS = [
  { value: 5000, suffix: "+", label: "Happy Customers" },
  { value: 98, suffix: "%", label: "Satisfaction Rate" },
  { value: 50000, suffix: "+", label: "Products Sold" },
  { value: 4.9, suffix: "", label: "Average Rating", decimals: 1 },
] as const;

export const FEATURES = [
  {
    title: "Natural Ingredients",
    description:
      "Crafted with botanical extracts and skin-loving actives sourced from nature's finest.",
    icon: "leaf" as const,
  },
  {
    title: "Dermatologically Inspired",
    description:
      "Formulations developed with dermatological science for safe, effective skincare.",
    icon: "shield" as const,
  },
  {
    title: "Premium Quality",
    description:
      "Luxury-grade ingredients and meticulous quality control in every product.",
    icon: "gem" as const,
  },
  {
    title: "Visible Results",
    description:
      "Clinically-inspired formulas that deliver noticeable improvements you can see and feel.",
    icon: "sparkles" as const,
  },
] as const;
