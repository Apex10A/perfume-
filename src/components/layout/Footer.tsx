import Link from "next/link";
import { ChatIcon } from "@/components/ui/ChatIcon";
import { brand, nav } from "@/config/brand";
import { buildContactLink } from "@/lib/whatsapp";

/** Everything here comes from src/config/brand.ts. */
export function Footer() {
  return (
    <footer className="border-t border-line bg-ink-soft/40 pt-16 pb-10">
      <div className="container-page">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <p className="font-display text-3xl text-cream">{brand.name}</p>
            <p className="mt-2 font-display text-lg text-cream-muted italic">{brand.tagline}</p>
            <a
              href={buildContactLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-gold px-5 text-sm font-medium text-ink transition-colors hover:bg-gold-bright"
            >
              <ChatIcon />
              WhatsApp {brand.whatsappDisplay}
              <span className="sr-only">(opens WhatsApp)</span>
            </a>
            <p className="mt-4 text-sm text-cream-muted">{brand.location}</p>
          </div>

          <nav aria-labelledby="footer-explore">
            <h2 id="footer-explore" className="eyebrow">
              Explore
            </h2>
            <ul className="mt-4 space-y-1 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-10 items-center text-cream-muted transition-colors hover:text-gold-bright"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow">Hours</h2>
            <dl className="mt-4 space-y-3 text-sm">
              {brand.hours.map((h) => (
                <div key={h.days}>
                  <dt className="text-cream">{h.days}</dt>
                  <dd className="text-cream-muted">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h2 className="eyebrow">Delivery</h2>
            <ul className="mt-4 space-y-3 text-sm text-cream-muted">
              {brand.delivery.map((d) => (
                <li key={d} className="flex gap-2">
                  <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-gold" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-xs text-cream-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {brand.name}
          </p>
          <p className="rounded-full border border-gold/30 px-3 py-1.5 text-cream">{brand.footerNote}</p>
        </div>
      </div>
    </footer>
  );
}
