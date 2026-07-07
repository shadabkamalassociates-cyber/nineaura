import type { Product } from "@/lib/types";

const sharedReviews = [
  {
    id: "r1",
    author: "Priya Sharma",
    rating: 5,
    comment:
      "Absolutely love this product! My skin has never looked better. The texture is luxurious and results are visible within weeks.",
    date: "2025-01-15",
  },
  {
    id: "r2",
    author: "Ananya Patel",
    rating: 5,
    comment:
      "Nine Aura has become my go-to skincare brand. Premium quality at a reasonable price. Highly recommend!",
    date: "2025-02-20",
  },
  {
    id: "r3",
    author: "Meera Reddy",
    rating: 4,
    comment:
      "Great product with noticeable results. The packaging is beautiful and it makes a perfect gift too.",
    date: "2025-03-10",
  },
];

export const products: Product[] = [
  {
    id: "1",
    slug: "kojic-soap",
    name: "Kojic Soap",
    shortDescription:
      "Brightening soap that reduces pigmentation and fades acne marks for an even, radiant complexion.",
    description:
      "Our signature Kojic Soap harnesses the power of kojic acid — a natural brightening agent derived from fermented rice — to target hyperpigmentation, dark spots, and uneven skin tone. Enriched with nourishing botanical oils, this luxurious bar deeply cleanses while gently illuminating your skin with every wash.",
    price: 349,
    originalPrice: 449,
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1608248543801-ba977f0a4b46?w=800&h=800&fit=crop",
    ],
    category: "soap",
    benefits: [
      "Reduces pigmentation",
      "Fades acne marks",
      "Brightens skin tone",
      "Deep cleansing",
    ],
    ingredients: [
      "Kojic Acid",
      "Coconut Oil",
      "Shea Butter",
      "Vitamin E",
      "Glycerin",
      "Natural Fragrance",
    ],
    popularity: 95,
    isFeatured: true,
    isNew: false,
    reviews: sharedReviews,
    faq: [
      {
        question: "How often should I use Kojic Soap?",
        answer:
          "Use once or twice daily. For sensitive skin, start with once daily in the evening and gradually increase.",
      },
      {
        question: "Can I use it on my body?",
        answer:
          "Yes! Kojic Soap is safe for both face and body, especially effective on areas with pigmentation.",
      },
    ],
  },
  {
    id: "2",
    slug: "glutathione-soap",
    name: "Glutathione Soap",
    shortDescription:
      "Antioxidant-rich brightening soap that evens skin tone and protects against environmental damage.",
    description:
      "Experience the transformative power of glutathione — the master antioxidant — in our premium Glutathione Soap. This advanced formula works to brighten dull skin, reduce melanin production, and provide powerful antioxidant protection against free radicals and pollution.",
    price: 399,
    originalPrice: 499,
    image:
      "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800&h=800&fit=crop",
    ],
    category: "soap",
    benefits: [
      "Brightens skin",
      "Reduces pigmentation",
      "Even skin tone",
      "Antioxidant protection",
    ],
    ingredients: [
      "L-Glutathione",
      "Alpha Arbutin",
      "Vitamin C",
      "Olive Oil",
      "Aloe Vera Extract",
      "Natural Emollients",
    ],
    popularity: 88,
    isFeatured: true,
    isNew: true,
    reviews: sharedReviews,
    faq: [
      {
        question: "Is Glutathione Soap suitable for all skin types?",
        answer:
          "Yes, our formula is gentle enough for all skin types. Those with very sensitive skin should patch test first.",
      },
    ],
  },
  {
    id: "3",
    slug: "night-cream",
    name: "Night Cream",
    shortDescription:
      "Intensive overnight treatment targeting pigmentation, dark circles, and acne spots while you sleep.",
    description:
      "Wake up to visibly transformed skin with our luxurious Night Cream. This rich, nourishing formula works through the night to target pigmentation, fade acne spots, reduce dark circles, and deeply hydrate. Infused with retinol alternatives and brightening peptides for a radiant morning glow.",
    price: 899,
    originalPrice: 1099,
    image:
      "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1570194065650-d99fb4b38b17?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1620916564558-831395a4d2d7?w=800&h=800&fit=crop",
    ],
    category: "cream",
    benefits: [
      "Targets pigmentation",
      "Helps with acne spots",
      "Helps reduce dark circles",
      "Nourishes skin",
    ],
    ingredients: [
      "Niacinamide",
      "Hyaluronic Acid",
      "Vitamin E",
      "Bakuchiol",
      "Ceramides",
      "Squalane",
    ],
    popularity: 92,
    isFeatured: true,
    isNew: false,
    reviews: sharedReviews,
    faq: [
      {
        question: "How should I use Night Cream?",
        answer:
          "Apply a pea-sized amount to cleansed face and neck every evening. Gently massage in upward motions until absorbed.",
      },
    ],
  },
  {
    id: "4",
    slug: "moroccan-blue-sugar-scrub",
    name: "Moroccan Blue Sugar Scrub",
    shortDescription:
      "Exfoliating sugar scrub with Moroccan blue clay that brightens, nourishes, and reveals silky smooth skin.",
    description:
      "Indulge in a spa-like experience with our Moroccan Blue Sugar Scrub. Fine sugar crystals blended with rare Moroccan blue clay gently exfoliate dead skin cells while nourishing oils leave your skin soft, bright, and irresistibly smooth. The enchanting blue hue comes from natural minerals — no artificial dyes.",
    price: 549,
    originalPrice: 649,
    image:
      "https://images.unsplash.com/photo-1608248543801-ba977f0a4b46?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1608248543801-ba977f0a4b46?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1570554886111-e80f2596ac18?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&h=800&fit=crop",
    ],
    category: "scrub",
    benefits: ["Exfoliates", "Brightens", "Nourishes", "Removes dead skin"],
    ingredients: [
      "Moroccan Blue Clay",
      "Cane Sugar",
      "Sweet Almond Oil",
      "Jojoba Oil",
      "Vitamin E",
      "Essential Oils",
    ],
    popularity: 85,
    isFeatured: true,
    isNew: true,
    reviews: sharedReviews,
    faq: [
      {
        question: "How often should I exfoliate?",
        answer:
          "Use 2-3 times per week for normal skin. Sensitive skin types should limit to once weekly.",
      },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.isFeatured);
}

export function getRelatedProducts(slug: string, limit = 3): Product[] {
  const current = getProductBySlug(slug);
  if (!current) return products.slice(0, limit);
  return products.filter((p) => p.slug !== slug).slice(0, limit);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}
