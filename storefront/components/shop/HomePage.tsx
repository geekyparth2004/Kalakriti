"use client";
import { useShop } from "./Store";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { collectionUrl, inCollection, photo } from "@/lib/catalog";
import { Grid } from "./Shopping";
const slides = [
  {
    image: "hero-frames",
    category: "The frame collection",
    title: "Portraits of the past",
    cta: "Shop photo frames",
    slug: "photo-frames",
    alt: "Gilded botanical picture frames arranged on burgundy velvet",
  },
  {
    image: "hero-decor",
    category: "Premium decor",
    title: "The sculptural edit",
    cta: "Explore decor",
    slug: "premium-collection",
    alt: "Brass sculptures and carved bookends on a dark wooden console",
  },
  {
    image: "hero-ganesh",
    category: "The devotional collection",
    title: "A place for devotion",
    cta: "Shop god idols",
    slug: "god-idols",
    alt: "A brass Ganesha with a lit oil lamp and marigolds",
  },
  {
    image: "hero-kitchen",
    category: "Kitchen & dining",
    title: "At the Indian table",
    cta: "Explore kitchenware",
    slug: "kitchen-dining",
    alt: "Copper drinkware and brass serving dishes in warm sunlight",
  },
];
export function HomePage() {
  const {
    catalog: { products, collections },
  } = useShop();
  const names = new Map(collections.map((c) => [c.slug, c.name]));
  const [index, setIndex] = useState(0),
    [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const timer = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % slides.length);
    }, 9000);
    return () => clearInterval(timer);
  }, [paused]);
  const select = (n: number) => {
    setPaused(true);
    setIndex((n + slides.length) % slides.length);
  };
  const s = slides[index];
  return (
    <main>
      <section
        className="hero"
        aria-roledescription="carousel"
        aria-label="Featured collections"
        onFocusCapture={() => setPaused(true)}
      >
        <img
          key={s.image}
          className="hero-photo"
          src={photo(s.image)}
          alt={s.alt}
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="hero-copy" key={s.title}>
          <span className="hero-kicker">{s.category}</span>
          <h1>{s.title}</h1>
          <a
            href={collectionUrl(names.has(s.slug) ? s.slug : "all")}
            className="hero-cta"
          >
            {names.has(s.slug)
              ? "Shop " + names.get(s.slug)
              : "Shop all products"}
          </a>
        </div>
        <button
          className="slide-control prev"
          aria-label="Previous collection"
          onClick={() => select(index - 1)}
        >
          <ChevronLeft />
        </button>
        <button
          className="slide-control next"
          aria-label="Next collection"
          onClick={() => select(index + 1)}
        >
          <ChevronRight />
        </button>
        <div className="dots">
          {slides.map((v, i) => (
            <button
              key={v.image}
              aria-label={"Show " + v.category}
              aria-current={index === i}
              onClick={() => select(i)}
            >
              <span />
            </button>
          ))}
        </div>
      </section>
      {names.has("premium-collection") && (
        <section className="section wrap">
          <h2>{names.get("premium-collection")}</h2>
          <Grid
            items={inCollection("premium-collection", products).slice(0, 4)}
          />
          <a className="section-link" href="/collections/premium-collection">
            Explore all
          </a>
        </section>
      )}
      <section className="section categories wrap">
        <h2>Shop by category</h2>
        <div className="category-grid">
          {["bookends", "photo-frames", "vases"]
            .filter((slug) => names.has(slug))
            .map((slug) => {
              const image = products.find((p) => p.tags.includes(slug))
                ?.images[0];
              return (
                image && (
                  <a key={slug} href={collectionUrl(slug)}>
                    <img src={image} alt="" loading="lazy" />
                    <span>{names.get(slug)}</span>
                  </a>
                )
              );
            })}
        </div>
        <div className="category-directory">
          {collections.map((c) => (
            <a key={c.slug} href={collectionUrl(c.slug)}>
              {c.name}
            </a>
          ))}
        </div>
      </section>
      {names.has("garden-decor") && (
        <section className="garden">
          <img
            src={photo("birdbath")}
            loading="lazy"
            alt="Stone birdbath among garden foliage"
          />
          <div>
            <h2>{names.get("garden-decor")}</h2>
            <p>Stone birds, quiet corners and a little space outdoors.</p>
            <a className="outline" href="/collections/garden-decor">
              Shop the collection
            </a>
          </div>
        </section>
      )}
      {names.has("new-arrivals") && (
        <section className="section wrap">
          <h2>{names.get("new-arrivals")}</h2>
          <Grid
            items={inCollection("new-arrivals", products).slice(-4).reverse()}
          />
          <a href="/collections/new-arrivals" className="section-link">
            Explore all
          </a>
        </section>
      )}
      {names.has("god-idols") && (
        <a className="feature-banner" href="/collections/god-idols">
          <img src={photo("hero-ganesh")} alt="" loading="lazy" />
          <div>
            <h2>{names.get("god-idols")}</h2>
            <span className="hero-cta">Discover the collection</span>
          </div>
        </a>
      )}
      {names.has("kitchen-dining") && (
        <section className="section wrap">
          <h2>{names.get("kitchen-dining")}</h2>
          <Grid items={inCollection("kitchen-dining", products).slice(0, 4)} />
          <a className="section-link" href="/collections/kitchen-dining">
            Explore all
          </a>
        </section>
      )}
    </main>
  );
}
