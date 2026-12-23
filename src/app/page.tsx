import { Suspense } from "react";
import { Collection } from "@/components/collection/Collection";
import { DiscoveryBanner } from "@/components/discovery/DiscoveryBanner";
import { GoldDust } from "@/components/hero/GoldDust";
import { Hero, type HeroScene } from "@/components/hero/Hero";
import { WordReveal } from "@/components/hero/WordReveal";
import { ScentQuiz } from "@/components/quiz/ScentQuiz";
import { brand } from "@/config/brand";
import { moodQuestion, occasionQuestion, quiz, strengthQuestion } from "@/config/quiz";
import { discoverySet, families, getFamily, getProduct, productTypeLabels, products, vialImage } from "@/config/products";

/** Home page: hero, collection, quiz, discovery set. All content comes from src/config. */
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

  // Each section sits in its own Suspense boundary so React hydrates them as
  // separate, shorter tasks instead of one long one (lower Total Blocking Time).
  // Nothing here suspends: the fallbacks are never shown.
  return (
    <>
      <Suspense>
        <Hero
          scenes={heroScenes}
          eyebrow={brand.name}
          headline={<WordReveal text={brand.hero.headline} />}
          subline={brand.hero.subline}
          cta={{ href: "#quiz", label: brand.hero.cta }}
          secondaryCta={{ href: "#collection", label: brand.hero.secondaryCta }}
          particles={<GoldDust />}
        />
      </Suspense>

      <Suspense>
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
      </Suspense>

      <Suspense>
        <ScentQuiz
          products={products}
          questions={[occasionQuestion, moodQuestion, strengthQuestion]}
          copy={quiz}
        />
      </Suspense>

      <Suspense>
        <DiscoveryBanner
          name={discoverySet.name}
          tagline={discoverySet.tagline}
          description={discoverySet.description}
          price={discoverySet.price}
          sizeLabel={`${discoverySet.vialCount} × ${discoverySet.vialMl}ml decants`}
          vials={discoverySet.includes.map((id) => {
            const p = getProduct(id)!;
            return { id, name: p.name, image: vialImage(id), color: p.liquid };
          })}
        />
      </Suspense>
    </>
  );
}
