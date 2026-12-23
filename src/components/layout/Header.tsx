import Link from "next/link";
import { brand, nav } from "@/config/brand";
import { buildContactLink } from "@/lib/whatsapp";
import { ChatIcon } from "@/components/ui/ChatIcon";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/70 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-display text-2xl leading-none text-cream">
          {brand.shortName}
          <span className="ml-1.5 hidden text-base text-cream-muted sm:inline">Fragrance House</span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm text-cream-muted">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-gold-bright">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={buildContactLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-gold/50 px-4 text-sm text-gold-bright transition-colors hover:bg-gold hover:text-ink"
        >
          <ChatIcon />
          <span>Chat to order</span>
          <span className="sr-only">(opens WhatsApp)</span>
        </a>
      </div>
    </header>
  );
}
