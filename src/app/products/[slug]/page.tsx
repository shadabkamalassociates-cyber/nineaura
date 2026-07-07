import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/products/product-detail";
import { PageHeader } from "@/components/shared/page-header";
import { getProductBySlug, products } from "@/lib/data/products";
import { BRAND } from "@/lib/constants";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} | ${BRAND.name}`,
      description: product.shortDescription,
      images: [{ url: product.image, width: 600, height: 600, alt: product.name }],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  return (
    <>
      <PageHeader title={product.name} subtitle={product.shortDescription} />
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <ProductDetail product={product} />
        </div>
      </section>
    </>
  );
}
