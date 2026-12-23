import { notFound } from "next/navigation";
import { ProductDrawer } from "@/components/product/ProductDrawer";
import { ProductView } from "@/components/product/ProductView";
import { getProductViewProps, productStaticParams } from "@/lib/productPage";

export const generateStaticParams = productStaticParams;

/** Soft navigation from the grid: the product opens in a drawer over the page. */
export default async function ProductDrawerPage({ params }: PageProps<"/scent/[id]">) {
  const { id } = await params;
  const props = getProductViewProps(id);
  if (!props) notFound();
  const titleId = `drawer-title-${id}`;

  return (
    <ProductDrawer titleId={titleId}>
      <ProductView {...props} titleId={titleId} headingLevel="h2" />
    </ProductDrawer>
  );
}
