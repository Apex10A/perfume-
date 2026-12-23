import { GoldDust } from "@/components/hero/GoldDust";
import { Hero, type HeroScene } from "@/components/hero/Hero";
import { WordReveal } from "@/components/hero/WordReveal";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Bottle } from "@/components/ui/Bottle";
import { brand } from "@/config/brand";
import { discoverySet, getFamily, getProduct, products, vialImage } from "@/config/products";
import { formatPrice } from "@/lib/format";

/*
 * Home page. Sections not yet animated are static placeholders that later
 * steps replace (grid → Step 4, quiz → Step 6, discovery → Step 7).
 */
export default function Home() {
  const heroScenes: HeroScene[] = brand.hero.sequence.map((id) => {
    const p = getProduct(id)!;
    return {
      id: p.id,
      name: p.name,
      family: getFamily(p.family).label,
      accent: p.accent,
      bottle: p.images.bottle,
      alt: p.images.alt,
    };
  });

  return (
    <>
      <Hero
        scenes={heroScenes}
        eyebrow={brand.name}
        headline={<WordReveal text={brand.hero.headline} />}
        subline={brand.hero.subline}
        cta={{ href: "#quiz", label: brand.hero.cta }}
        secondaryCta={{ href: "#collection", label: brand.hero.secondaryCta }}
        particles={<GoldDust />}
      />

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
