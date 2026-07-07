"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/data/products";
import type { Product } from "@/lib/types";
import { useCart } from "@/context/cart-context";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -8 }}
      className="group"
    >
      <div className="glass-card overflow-hidden rounded-2xl transition-shadow duration-500 hover:shadow-luxury">
        <Link href={`/products/${product.slug}`} className="block">
          <div className="relative aspect-square overflow-hidden bg-cream">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            />
            {product.isNew && (
              <Badge className="absolute left-4 top-4 bg-gold text-navy hover:bg-gold">
                New
              </Badge>
            )}
            {product.originalPrice && (
              <Badge
                variant="secondary"
                className="absolute right-4 top-4 bg-navy/80 text-white"
              >
                Sale
              </Badge>
            )}
          </div>
        </Link>

        <div className="p-6">
          <Link href={`/products/${product.slug}`}>
            <h3 className="font-heading text-xl font-medium text-navy transition-colors group-hover:text-gold">
              {product.name}
            </h3>
          </Link>
          <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
            {product.shortDescription}
          </p>
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-semibold text-navy">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
          </div>
          <Button
            onClick={() => addItem(product)}
            className="mt-4 w-full bg-navy text-white hover:bg-navy-light"
          >
            <ShoppingBag className="mr-2 h-4 w-4" />
            Buy Now
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
