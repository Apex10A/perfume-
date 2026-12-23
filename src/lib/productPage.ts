import { families, getProduct, noteLayers, productTypeLabels, products, strengthLabels } from "@/config/products";

/** Everything ProductView needs for one product, or null if the id is unknown. */
export function getProductViewProps(id: string) {
  const product = getProduct(id);
  if (!product) return null;
  return {
    product,
    family: families.find((f) => f.id === product.family)!,
    typeLabels: productTypeLabels,
    noteLayers,
    strengthLabels,
  };
}

export const productStaticParams = () => products.map((p) => ({ id: p.id }));
