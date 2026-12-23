import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/product/ProductView";
import { brand } from "@/config/brand";
import { getProductViewProps, productStaticParams } from "@/lib/productPage";

export const generateStaticParams = productStaticParams;
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/scent/[id]">): Promise<Metadata> {
  const { id } = await params;
  const props = getProductViewProps(id);
  if (!props) return {};
  return {
    title: `${props.product.name} · ${brand.name}`,
    description: `${props.product.tagline} ${props.product.description}`,
  };
}

/** Direct visit, shared link or refresh: the full product page. */
export default async function ProductPage({ params }: PageProps<"/scent/[id]">) {
  const { id } = await params;
  const props = getProductViewProps(id);
  if (!props) notFound();

  return (
    <div className="container-page pt-24 pb-24 md:pt-32">
      <Link
        href="/#collection"
        className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm text-cream-muted transition-colors hover:text-gold-bright"
      >
        <span aria-hidden="true">←</span> Back to the collection
      </Link>
      <ProductView {...props} titleId="product-title" headingLevel="h1" />
    </div>
  );
}
