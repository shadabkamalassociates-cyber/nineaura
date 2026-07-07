import Link from "next/link";
import { AtSign, Mail, Phone } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { BRAND, NAV_LINKS } from "@/lib/constants";
import { products } from "@/lib/data/products";

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-block">
              <span className="font-heading text-2xl font-semibold tracking-[0.2em] text-gold">
                {BRAND.name}
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              {BRAND.tagline}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Premium skincare solutions designed for glowing, healthy,
              confident skin.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">
              Products
            </h4>
            <ul className="space-y-3">
              {products.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="text-sm text-white/60 transition-colors hover:text-gold"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-gold"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold" />
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${BRAND.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-gold"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold" />
                  {BRAND.phone}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-gold"
                >
                  <AtSign className="h-4 w-4 shrink-0 text-gold" />
                  {BRAND.instagram}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-10 bg-white/10" />

        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-white/40">
            © 2025 {BRAND.name}. All Rights Reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/faq"
              className="text-sm text-white/40 transition-colors hover:text-gold"
            >
              FAQ
            </Link>
            <Link
              href="/contact"
              className="text-sm text-white/40 transition-colors hover:text-gold"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
