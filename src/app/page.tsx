import { SectionHeading } from "@/components/layout/SectionHeading";
import { Bottle } from "@/components/ui/Bottle";
import { ButtonLink } from "@/components/ui/Button";
import { brand } from "@/config/brand";
import { discoverySet, getFamily, getProduct, products, vialImage } from "@/config/products";
import { formatPrice } from "@/lib/format";

/*
 * Step 2: static layout. Each section is a placeholder that later steps
 * replace with its animated component (Hero → Step 3, grid → Step 4, …).
 */
export default function Home() {
  const heroProduct = getProduct(brand.hero.sequence[0])!;

  return (
    <>
      {/* HERO (animated in Step 3) */}
      <section aria-labelledby="hero-title" className="relative flex min-h-svh items-center overflow-hidden pt-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_55%,var(--color-indigo-bright)_0%,var(--color-indigo-deep)_45%,transparent_80%)] opacity-70"
        />
        <div className="container-page grid items-center gap-6 py-10 md:grid-cols-2 md:gap-12">
          <div className="order-2 text-center md:order-1 md:text-left">
            <p className="eyebrow mb-4">{brand.name}</p>
            <h1 id="hero-title" className="text-display-xl text-cream">
              {brand.hero.headline}
            </h1>
            <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-cream-muted md:mx-0 md:text-lg">
              {brand.hero.subline}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
              <ButtonLink href="#quiz">{brand.hero.cta}</ButtonLink>
              <ButtonLink href="#collection" variant="ghost">
                Shop the collection
              </ButtonLink>
            </div>
          </div>
          <div className="order-1 mx-auto w-52 sm:w-64 md:order-2 md:w-80">
            <Bottle src={heroProduct.images.bottle} alt={heroProduct.images.alt} width={320} eager />
          </div>
        </div>
      </section>

      {/* COLLECTION (grid + filter in Step 4) */}
      <section id="collection" aria-labelledby="collection-title" className="py-24 md:py-32">
        <div className="container-page">
          <SectionHeading
            id="collection-title"
            eyebrow="The collection"
            title="Every bottle tells a story"
            intro="Eau de parfum, rich perfume oils and light body mists. Tap a scent to see its notes."
          />
          <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 md:gap-6">
            {products.map((p) => (
              <li
                key={p.id}
                className="rounded-2xl border border-line bg-ink-soft/80 p-4 md:p-5"
                style={{ boxShadow: `0 20px 60px -40px ${p.accent}` }}
              >
                <div className="mx-auto w-24 sm:w-28 md:w-32">
                  <Bottle src={p.images.bottle} alt={p.images.alt} width={160} />
                </div>
                <p className="eyebrow mt-4 text-[0.65rem]">{getFamily(p.family).label}</p>
                <h3 className="mt-1 text-2xl leading-tight text-cream">{p.name}</h3>
                <p className="mt-1 text-sm text-cream-muted">from {formatPrice(Math.min(...p.sizes.map((s) => s.price)))}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* QUIZ (Step 6) */}
      <section id="quiz" aria-labelledby="quiz-title" className="bg-indigo-deep/60 py-24 md:py-32">
        <div className="container-page">
          <SectionHeading
            id="quiz-title"
            align="center"
            eyebrow="Find your scent"
            title="Three questions. One bottle."
            intro="Tell us where you're going and how you want to feel, and we'll pick the scent for you."
          />
        </div>
      </section>

      {/* DISCOVERY SET (Step 7) */}
      <section id="discovery" aria-labelledby="discovery-title" className="py-24 md:py-32">
        <div className="container-page grid items-center gap-12 md:grid-cols-2">
          <SectionHeading
            id="discovery-title"
            eyebrow={discoverySet.name}
            title={discoverySet.tagline}
            intro={discoverySet.description}
          />
          <div className="flex items-end justify-center gap-3">
            {discoverySet.includes.map((id) => {
              const p = getProduct(id)!;
              return (
                <div key={id} className="w-10 sm:w-12">
                  <Bottle src={vialImage(id)} alt={`Sample vial of ${p.name}`} width={48} ratio={400 / 120} />
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
