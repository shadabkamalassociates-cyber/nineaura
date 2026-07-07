"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const floatingProducts = [
  {
    src: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300&h=300&fit=crop",
    alt: "Skincare product",
    className: "top-[15%] left-[5%] w-24 h-24 md:w-32 md:h-32",
    delay: 0,
  },
  {
    src: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=300&h=300&fit=crop",
    alt: "Night cream",
    className: "top-[20%] right-[8%] w-28 h-28 md:w-36 md:h-36",
    delay: 0.5,
  },
  {
    src: "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=300&h=300&fit=crop",
    alt: "Beauty soap",
    className: "bottom-[25%] left-[10%] w-20 h-20 md:w-28 md:h-28",
    delay: 1,
  },
  {
    src: "https://images.unsplash.com/photo-1608248543801-ba977f0a4b46?w=300&h=300&fit=crop",
    alt: "Sugar scrub",
    className: "bottom-[20%] right-[5%] w-24 h-24 md:w-32 md:h-32",
    delay: 1.5,
  },
];

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden bg-navy">
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-[#0f2248] to-navy-light" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,175,55,0.08)_0%,_transparent_70%)]" />

      {floatingProducts.map((product, i) => (
        <motion.div
          key={i}
          className={`absolute hidden overflow-hidden rounded-2xl shadow-luxury lg:block ${product.className}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: 1,
            y: [0, -15, 0],
          }}
          transition={{
            opacity: { delay: product.delay + 0.5, duration: 0.8 },
            y: {
              delay: product.delay,
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
        >
          <Image
            src={product.src}
            alt={product.alt}
            fill
            className="object-cover"
            sizes="150px"
          />
          <div className="absolute inset-0 rounded-2xl ring-1 ring-gold/20" />
        </motion.div>
      ))}

      <div className="container relative mx-auto flex min-h-[90vh] flex-col items-center justify-center px-4 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/5 px-4 py-2 backdrop-blur-sm"
        >
          <Sparkles className="h-4 w-4 text-gold" />
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
            Radiant Skin. Confident You.
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-heading max-w-4xl text-4xl font-light leading-tight tracking-tight text-white md:text-6xl lg:text-7xl"
        >
          Reveal Your Most{" "}
          <span className="bg-gradient-to-r from-gold via-gold-light to-gold bg-clip-text text-transparent">
            Radiant Skin
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 max-w-2xl text-lg text-white/70 md:text-xl"
        >
          Premium skincare solutions designed for glowing, healthy, confident
          skin.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <Link
            href="/shop"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-gold px-8 text-sm font-medium text-navy transition-all hover:bg-gold-light"
          >
            Shop Now
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/products"
            className="inline-flex h-11 items-center justify-center rounded-lg border border-gold/50 bg-transparent px-8 text-sm font-medium text-white transition-all hover:bg-white/10"
          >
            Explore Collection
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/30 p-1"
          >
            <div className="h-2 w-1 rounded-full bg-gold" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
