import { brand, nav } from "@/config/brand";
import { Rule } from "@/components/ui/Rule";
import { FeaturedCounter } from "./FeaturedCounter";

/**
 * Rule, then name · nav · "No. 02 of 08", then rule.
 * Phones: name and counter share the first line, nav sits on its own line below.
 */
export function Masthead() {
  return (
    <header className="shell pt-5 md:pt-8">
      <Rule />
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4 md:py-5">
        <a
          href="#top"
          className="font-display text-xl leading-none transition-opacity duration-200 hover:opacity-60 md:text-2xl"
        >
          {brand.name}
        </a>

        <FeaturedCounter className="md:order-last" />

        <nav aria-label="Main" className="w-full md:w-auto">
          <ul className="grid grid-cols-2 gap-x-6 md:flex md:gap-10">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="label inline-block py-2 text-muted transition-opacity duration-200 hover:opacity-60"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <Rule delay={0.15} />
    </header>
  );
}
