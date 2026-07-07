"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { AtSign } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { BRAND } from "@/lib/constants";
import { instagramImages } from "@/lib/data/testimonials";

export function InstagramSection() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Follow Our Journey"
          subtitle="Join our community of radiant skin enthusiasts on Instagram."
        />

        <div className="mb-8 text-center">
          <Link
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-gold transition-colors hover:text-gold-light"
          >
            <AtSign className="h-5 w-5" />
            <span className="font-medium">{BRAND.instagram}</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {instagramImages.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              className="group relative aspect-square overflow-hidden rounded-xl"
            >
              <Image
                src={src}
                alt={`Nine Aura Instagram ${index + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, 16vw"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-navy/0 transition-colors group-hover:bg-navy/40">
                <AtSign className="h-8 w-8 text-white opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
