import { Collection } from "@/components/collection/Collection";
import { GoldDust } from "@/components/hero/GoldDust";
import { Hero, type HeroScene } from "@/components/hero/Hero";
import { WordReveal } from "@/components/hero/WordReveal";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Bottle } from "@/components/ui/Bottle";
import { brand } from "@/config/brand";
import { discoverySet, families, getFamily, getProduct, productTypeLabels, products, vialImage } from "@/config/products";

/*
 * Home page. Sections not yet animated are static placeholders that later
 * steps replace (quiz → Step 6, discovery → Step 7).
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

      <Collection
        products={products}
        families={families}
        typeLabels={productTypeLabels}
        heading={{
          eyebrow: "The collection",
          title: "Every bottle tells a story",
          intro: "Eau de parfum, rich perfume oils and light body mists. Pick a family to narrow it down.",
        }}
      />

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
