import { brand } from "@/config/brand";
import type { Size } from "@/types/product";
import { formatPrice } from "./format";

type Orderable = { name: string };

/** Builds a wa.me link with the order pre-filled. */
export function buildOrderLink(item: Orderable, size: Pick<Size, "label" | "price">) {
  const message = [
    brand.orderGreeting,
    "",
    `• ${item.name}`,
    `• Size: ${size.label}`,
    `• Price: ${formatPrice(size.price)}`,
    "",
    "Please confirm availability and delivery. Thank you!",
  ].join("\n");

  return `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
