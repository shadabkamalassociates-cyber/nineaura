"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Star, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ProductCard } from "@/components/products/product-card";
import { formatPrice, getRelatedProducts } from "@/lib/data/products";
import type { Product } from "@/lib/types";
import { useCart } from "@/context/cart-context";

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const { addItem } = useCart();
  const related = getRelatedProducts(product.slug);

  const avgRating =
    product.reviews.reduce((sum, r) => sum + r.rating, 0) /
    product.reviews.length;

  return (
    <div>
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <motion.div
            className="relative aspect-square cursor-zoom-in overflow-hidden rounded-2xl bg-cream"
            onClick={() => setZoomed(!zoomed)}
          >
            <Image
              src={product.images[selectedImage]}
              alt={product.name}
              fill
              className={`object-cover transition-transform duration-500 ${
                zoomed ? "scale-150" : "scale-100"
              }`}
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            <div className="absolute right-4 top-4 rounded-full bg-white/80 p-2 backdrop-blur-sm">
              <ZoomIn className="h-4 w-4 text-navy" />
            </div>
          </motion.div>

          <div className="mt-4 flex gap-3">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => {
                  setSelectedImage(i);
                  setZoomed(false);
                }}
                className={`relative h-20 w-20 overflow-hidden rounded-lg ring-2 transition-all ${
                  selectedImage === i
                    ? "ring-gold"
                    : "ring-transparent hover:ring-navy/20"
                }`}
              >
                <Image
                  src={img}
                  alt={`${product.name} ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2">
            {product.isNew && (
              <Badge className="bg-gold text-navy">New</Badge>
            )}
            <Badge variant="outline" className="capitalize">
              {product.category}
            </Badge>
          </div>

          <h1 className="font-heading mt-4 text-3xl font-light text-navy md:text-4xl">
            {product.name}
          </h1>

          <div className="mt-2 flex items-center gap-2">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.round(avgRating)
                      ? "fill-gold text-gold"
                      : "text-navy/20"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              ({product.reviews.length} reviews)
            </span>
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-semibold text-navy">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-lg text-muted-foreground line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <p className="mt-6 leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          <div className="mt-6">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-navy">
              Benefits
            </h3>
            <ul className="grid gap-2 sm:grid-cols-2">
              {product.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          <Separator className="my-6" />

          <div className="flex items-center gap-4">
            <div className="flex items-center rounded-lg border border-navy/20">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-10 text-center font-medium">{quantity}</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            <Button
              size="lg"
              className="flex-1 bg-navy text-white hover:bg-navy-light"
              onClick={() => addItem(product, quantity)}
            >
              <ShoppingBag className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-20 grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="font-heading mb-6 text-2xl font-light text-navy">
            Ingredients
          </h2>
          <div className="flex flex-wrap gap-2">
            {product.ingredients.map((ingredient) => (
              <Badge
                key={ingredient}
                variant="secondary"
                className="bg-cream px-4 py-2 text-navy"
              >
                {ingredient}
              </Badge>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-heading mb-6 text-2xl font-light text-navy">
            Customer Reviews
          </h2>
          <div className="space-y-6">
            {product.reviews.map((review) => (
              <div key={review.id} className="glass-card rounded-xl p-6">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-navy">{review.author}</p>
                  <div className="flex">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-gold text-gold"
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {review.comment}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {product.faq.length > 0 && (
        <div className="mt-20">
          <h2 className="font-heading mb-6 text-2xl font-light text-navy">
            Frequently Asked Questions
          </h2>
          <Accordion className="w-full">
            {product.faq.map((item, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger className="text-left text-navy">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      )}

      <div className="mt-20">
        <h2 className="font-heading mb-8 text-2xl font-light text-navy">
          Related Products
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
